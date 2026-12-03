// Declarative pipeline for DW-Professional (Next.js web app, Expo app, design-token package).
//
// Agent requirements: Node.js >= 22 and npm on PATH (macOS or Linux), git, and Chromium-capable
// (Playwright downloads its own browser). The Jenkins "JUnit" plugin must be installed.
//
// Optional parameters:
//   TEST_DATABASE_URL  A THROWAWAY Postgres database (never a real one) with both migration sets applied
//                      (see docs/TESTING.md). Without it the database-backed integration tests are
//                      reported as skipped, and the log says so.
//   DEPLOYMENT_URL     A deployed base URL. When set, the final stage runs the post-deployment smoke tests.
//
// Browser testing: Playwright runs against ONE `next start` instance (port 3100) and ONE static Expo Web export (port 8081)
// started after the build, so the production build is made once and reused. Firefox, WebKit and Chromium run in parallel
// (PW_GROUP keeps their reports and artifacts apart). Visual baselines are never updated here; see docs/BROWSER_TESTING.md.
//
// Optional credential: github-status-token (secret text) publishes commit statuses; without it the build still runs.
// Nothing here deploys; deployment is Vercel's Git integration.

// Runs one Playwright group against the already-running test servers. `projects` is a string of --project flags.
def pw(String group, String projects, String extra = '') {
  withEnv(["PW_GROUP=${group}", "PLAYWRIGHT_BASE_URL=http://127.0.0.1:3100", "EXPO_WEB_URL=http://127.0.0.1:8081"]) {
    sh "npx playwright test ${projects} ${extra}"
  }
}

// Mandatory JUnit reports for this build (reports/junit/<name>.xml). A green build must have every one of them, fresh and
// non-empty; scripts/ci/validate-junit.mjs enforces that. Optional native reports (Maestro) are accepted when present.
def junitArgs(boolean strict) {
  def required = ['unit', 'component', 'integration', 'mobile', 'e2e-chromium', 'e2e-firefox', 'e2e-webkit', 'e2e-expo-web', 'e2e-responsive', 'e2e-a11y', 'e2e-visual', 'lighthouse']
  if (params.BRANDED_BROWSERS) { required << 'e2e-branded' }
  if (params.DEPLOYMENT_URL?.trim()) { required << 'e2e-smoke' }
  return "--require ${required.join(',')} --optional maestro-ios,maestro-android --since \$(cat reports/.junit-start)" + (strict ? ' --strict' : '')
}

pipeline {
  agent any

  options {
    timeout(time: 45, unit: 'MINUTES')
    timestamps()
    disableConcurrentBuilds(abortPrevious: true)
    buildDiscarder(logRotator(numToKeepStr: '20', artifactNumToKeepStr: '5'))
    skipDefaultCheckout(true)
  }

  // No automatic triggers. Run via Build Now or Build with Parameters only.
  // To add webhook support: expose Jenkins over HTTPS, then replace this comment with githubPush().
  // To add SCM polling: add triggers { pollSCM('H/5 * * * *') }.

  parameters {
    string(name: 'TEST_DATABASE_URL', defaultValue: '', description: 'Throwaway Postgres URL for integration tests (leave empty to skip them)')
    booleanParam(name: 'BRANDED_BROWSERS', defaultValue: false, description: 'Also run Google Chrome and Microsoft Edge (must be installed on the agent)')
    string(name: 'PW_WORKERS', defaultValue: '2', description: 'Playwright workers per parallel group (lower it on a loaded agent)')
    string(name: 'DEPLOYMENT_URL', defaultValue: '', description: 'Deployed base URL to smoke-test (leave empty to skip)')
  }

  environment {
    CI = 'true'
    NEXT_TELEMETRY_DISABLED = '1'
    // npm's cache lives outside the workspace, so a clean workspace still installs from a warm cache.
    npm_config_cache = "${env.HOME}/.npm"
    PLAYWRIGHT_BROWSERS_PATH = "${env.HOME}/.cache/ms-playwright"
    PW_WORKERS = "${params.PW_WORKERS}"
    PW_TIMEOUT = '120000'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
        // Clean, reproducible workspace without a plugin: remove everything untracked or ignored (node_modules is reinstalled by npm ci).
        sh 'git clean -ffdx'
        sh 'git log -1 --format="commit %H%n%an%n%s"'
        // Tell GitHub this exact commit is being tested. post.always replaces it with the terminal state, including on
        // failure or abort, so the check is never left pending. A missing credential never fails the build.
        catchError(buildResult: null, stageResult: null, message: 'Publishing the pending Jenkins status failed; the build continues') {
          withCredentials([string(credentialsId: 'github-status-token', variable: 'GITHUB_STATUS_TOKEN')]) {
            withEnv(['RESULT=RUNNING', "JENKINS_JOB=${env.JOB_NAME}"]) {
              sh 'node scripts/ci/publish-status.mjs'
            }
          }
        }
      }
    }

    stage('Prepare reports') {
      steps {
        // No report from an earlier build can survive into this one, and .junit-start lets the validator reject any file
        // that was written before this build began.
        sh '''
          set -e
          rm -rf reports/junit reports/coverage coverage playwright-report test-results
          mkdir -p reports/junit
          date +%s > reports/.junit-start
        '''
      }
    }

    stage('Validate environment') {
      steps {
        sh '''
          set -e
          node --version
          npm --version
          major="$(node -p "process.versions.node.split('.')[0]")"
          if [ "$major" -lt 22 ]; then echo "Node.js >= 22 is required (found $(node --version))"; exit 1; fi
          test -f package-lock.json || { echo "package-lock.json is missing; npm ci needs it"; exit 1; }
        '''
      }
    }

    stage('Install dependencies') {
      steps {
        // postinstall also generates both Prisma clients, so they are not generated again below.
        // The lockfile is written by the npm in package.json "packageManager"; the agent's own npm (10.x) rejects it as out of sync.
        sh '''
          npm_version="$(node -p "require('./package.json').packageManager.split('@')[1]")"
          npx --yes "npm@$npm_version" ci --prefer-offline --no-audit --no-fund
        '''
      }
    }

    stage('Prisma clients') {
      steps {
        // Only generate when postinstall did not (avoids a duplicate generate on every build).
        sh '''
          if [ -d generated ] && [ -n "$(ls -A generated 2>/dev/null)" ]; then
            echo "Prisma clients already generated by postinstall."
          else
            npx prisma generate && npm run companies:generate
          fi
        '''
      }
    }

    stage('Static analysis') {
      parallel {
        stage('ESLint') {
          steps { sh 'npm run lint' }
        }
        stage('TypeScript (web)') {
          steps {
            sh '''
              mkdir -p reports
              npx tsc --noEmit --pretty false 2>&1 | tee reports/typescript.txt
              exit "${PIPESTATUS[0]}"
            '''
          }
        }
        stage('TypeScript (Expo)') {
          steps { sh 'npm run typecheck:mobile' }
        }
        stage('Dependency audit') {
          steps {
            sh 'npm audit signatures'
            sh 'npm audit --omit=dev --audit-level=high'
            // Full report for the archive, including moderate and low findings that do not block.
            sh 'mkdir -p reports && (npm audit --omit=dev > reports/npm-audit.txt || true)'
          }
        }
      }
    }

    stage('Tests') {
      stages {
        stage('Reset coverage data') {
          steps { sh 'npm run coverage:clean' }
        }
        stage('Run suites') {
          parallel {
        stage('Unit') {
          steps { sh 'node scripts/run-tests.mjs unit --collect' }
        }
        stage('Component') {
          steps { sh 'node scripts/run-tests.mjs component --collect' }
        }
        stage('Integration') {
          steps {
            script {
              if (!params.TEST_DATABASE_URL?.trim()) {
                echo 'TEST_DATABASE_URL is empty: scripts/run-tests.mjs uses the throwaway Postgres on :5440 when it is up (npm run test:db:up); otherwise database-backed tests are SKIPPED, not passed.'
              } else if (params.TEST_DATABASE_URL.contains(':5432/') || params.TEST_DATABASE_URL.contains(':5433/')) {
                // Integration tests delete rows. Ports 5432/5433 hold other databases on this machine; never point tests at them.
                error('TEST_DATABASE_URL points at port 5432/5433 (a shared Postgres). Clear it, or use the throwaway database on port 5440.')
              }
            }
            sh 'TEST_DATABASE_URL="$TEST_DATABASE_URL" node scripts/run-tests.mjs integration --collect'
          }
        }
          }
        }
      }
    }

    stage('Coverage') {
      // The thresholds in .c8rc.json are NOT relaxed: a shortfall still fails this stage and the build. catchError only lets the
      // later stages run, so the browser and mobile reports are produced and published beside the failing coverage result
      // instead of the build ending with no test evidence at all.
      steps {
        catchError(buildResult: 'FAILURE', stageResult: 'FAILURE', message: 'Coverage is below the thresholds in .c8rc.json') {
          sh 'npm run coverage:report'
        }
      }
    }

    stage('Build') {
      parallel {
        stage('Production build') {
          steps {
            // `next build` directly: Prisma clients were generated above, so `npm run build`'s prebuild would repeat it.
            sh 'npm run icons && npx next build'
          }
        }
        stage('Expo and design tokens') {
          steps {
            sh 'npm run package:build'
            sh 'npm run doctor:mobile'
            sh 'npm run test:mobile'
            // Missing local imports (including CSS), wrong filename casing and platform routes without a default.
            sh 'npm run check:mobile-imports'
            // Bundles the Expo app for every platform; fails on unresolved imports or syntax errors. Web alone is not
            // enough: native bundles resolve a different module graph (.ios/.android/.native files, web-route stubs).
            // The web export is reused below as the Expo Web test server, so it is built only once.
            sh 'cd apps/mobile && npx expo export --platform web --output-dir ../../reports/expo-web'
            sh 'cd apps/mobile && npx expo export --platform ios --output-dir ../../reports/expo-ios'
            sh 'cd apps/mobile && npx expo export --platform android --output-dir ../../reports/expo-android'
          }
        }
      }
    }

    stage('Playwright browsers') {
      steps {
        // Cached in PLAYWRIGHT_BROWSERS_PATH (outside the workspace), so this is a no-op on a warm agent.
        sh 'npx playwright install chromium firefox webkit'
      }
    }

    stage('Start test servers') {
      steps {
        // JENKINS_NODE_COOKIE keeps Jenkins from killing the servers when this sh step ends; they are stopped in post { cleanup }.
        sh '''
          set -e
          mkdir -p .ci reports
          JENKINS_NODE_COOKIE=dontKillMe nohup npx next start -p 3100 > .ci/next.log 2>&1 &
          echo $! > .ci/next.pid
          # Static Expo Web export (react-native-web) on the port Expo's dev server normally uses.
          JENKINS_NODE_COOKIE=dontKillMe nohup python3 -m http.server 8081 --bind 127.0.0.1 --directory reports/expo-web > .ci/expo-web.log 2>&1 &
          echo $! > .ci/expo-web.pid
        '''
        // Readiness: poll until each answers (fails fast if the process died), then confirm the app renders, not just listens.
        sh 'scripts/ci/wait-for-url.sh http://127.0.0.1:3100/en-gb 120 .ci/next.pid'
        sh 'scripts/ci/wait-for-url.sh http://127.0.0.1:8081/ 30 .ci/expo-web.pid'
        sh 'curl -fsS http://127.0.0.1:3100/en-gb | grep -qi "<h1"'
      }
    }

    stage('Browser tests') {
      parallel {
        stage('Chromium + Mobile Chrome') {
          steps { script { pw('chromium', '--project=chromium --project=mobile') } }
        }
        stage('Firefox') {
          steps { script { pw('firefox', '--project=firefox') } }
        }
        stage('WebKit + Mobile Safari') {
          steps { script { pw('webkit', '--project=webkit --project=mobile-safari') } }
        }
        stage('Chrome + Edge') {
          when { expression { params.BRANDED_BROWSERS } }
          steps { script { pw('branded', '--project=chrome --project=msedge') } }
        }
        stage('Expo Web') {
          steps { script { pw('expo-web', '--project=expo-web') } }
        }
      }
    }

    stage('Quality checks') {
      parallel {
        stage('Responsive') {
          steps { script { pw('responsive', '--project=responsive') } }
        }
        stage('Accessibility') {
          steps { script { pw('a11y', '--project=a11y --project=a11y-mobile') } }
        }
        stage('Visual regression') {
          // Compares against committed baselines. A missing baseline FAILS (it is never silently created and passed);
          // baselines are updated only locally with `npm run test:visual:update` and reviewed in the pull request.
          steps { script { pw('visual', '--project=visual-chromium --project=visual-firefox --project=visual-webkit --project=visual-mobile') } }
        }
        stage('Performance (Lighthouse)') {
          steps { sh 'LIGHTHOUSE_URL=http://127.0.0.1:3100/en-gb node scripts/ci/lighthouse.mjs' }
        }
      }
    }

    stage('Security checks') {
      steps {
        // Headers and CSP are asserted by tests/e2e/security-headers.spec.ts (chromium group); dependencies by the audit stage.
        sh 'bash scripts/ci/check-secret-leak.sh'
      }
    }

    stage('Verify deployment') {
      when { expression { params.DEPLOYMENT_URL?.trim() } }
      steps {
        // PW_GROUP keeps this run's JUnit (e2e-smoke.xml), HTML report and artifacts apart from the others.
        withEnv(['PW_GROUP=smoke']) {
          sh 'PLAYWRIGHT_BASE_URL="$DEPLOYMENT_URL" npx playwright test --project=smoke'
        }
      }
    }

    stage('Validate test reports') {
      // Quality gate: every mandatory report must exist, be fresh, well-formed and contain executed tests. Test FAILURES
      // are not hidden here (they already failed their own stage); this stops a green build with missing evidence.
      steps {
        sh "node scripts/ci/validate-junit.mjs ${junitArgs(true)}"
      }
    }

    stage('Deployment readiness') {
      // Reached only when every stage above passed; a failure or unstable result anywhere skips it. It records the
      // verdict and does not deploy (deployment is Vercel's Git integration).
      steps {
        sh '''
          set -e
          mkdir -p reports
          printf '{"ready":true,"commit":"%s","build":"%s","checkedBy":"Jenkinsfile","note":"All quality gates passed; deployment itself is performed by Vercel."}\n' "$(git rev-parse HEAD)" "$BUILD_NUMBER" > reports/deployment-readiness.json
          cat reports/deployment-readiness.json
        '''
      }
    }
  }

  post {
    always {
      script {
        // Publish whatever reports exist, even when a stage failed. Real failures are kept (the build is
        // marked failed/unstable); nothing is generated here and empty results are not accepted silently.
        // The validator checks the mandatory reports first (all of them on a green build, only the malformed, stale,
        // empty or unexpected ones on a failed build). Its verdict is applied AFTER publishing so results always show.
        // No findFiles: that step needs the Pipeline Utility Steps plugin, which this Jenkins does not have.
        // Each phase below is isolated: an exception while recording JUnit (for example a malformed report) must neither skip
        // the artefact archive nor the GitHub status. It is never swallowed: it fails the build, and publishing still happens.
        boolean reportingFailed = false
        int reportStatus = 1
        try {
          sh 'mkdir -p reports/junit'
          def strict = currentBuild.currentResult == 'SUCCESS'
          reportStatus = sh(returnStatus: true, script: "node scripts/ci/validate-junit.mjs ${junitArgs(strict)}")
          def haveReports = sh(returnStatus: true, script: 'ls reports/junit/*.xml >/dev/null 2>&1') == 0
          if (haveReports) {
            junit testResults: 'reports/junit/*.xml', allowEmptyResults: false
          } else {
            echo 'NO JUNIT REPORTS were produced. Tests did not run: an earlier stage (checkout, install, lint or type-check) failed before the test stages started.'
          }

          // Totals on the build page, from the validator's own summary (never typed in by hand).
          def totals = sh(returnStdout: true, script: 'cat reports/junit-total.txt 2>/dev/null || true').trim()
          if (totals) { currentBuild.description = totals }

          // GitHub Checks (needs a GitHub Checks provider plugin; this Jenkins has checks-api but no provider, so this is
          // reported and skipped there). Commit statuses are published separately below.
          try {
            publishChecks name: 'Jenkins tests', title: totals ?: 'No test results', summary: totals ?: 'No JUnit reports were produced.',
              conclusion: (currentBuild.currentResult == 'SUCCESS' && reportStatus == 0) ? 'SUCCESS' : 'FAILURE',
              detailsURL: env.BUILD_URL
          } catch (Throwable t) {
            echo "GitHub Checks not published (${t.class.simpleName}); the commit statuses below are the GitHub signal."
          }
        } catch (Throwable t) {
          reportingFailed = true
          echo "JUnit publication failed (${t.class.simpleName}: ${t.message}). Artefacts and the GitHub status are still published; the build is marked failed."
        }

        if (reportStatus != 0 || reportingFailed) {
          // Mark it after everything is published; the junit step above has already recorded the tests it was given.
          currentBuild.result = 'FAILURE'
          echo 'JUnit report validation FAILED. See reports/junit-summary.txt (archived) for the reports that are missing, stale, malformed, empty or unexpected.'
        }

        // Screenshots, videos and traces of failed tests are inside test-results/ and playwright-report/. Excluded: the
        // exported Expo bundles (large, reproducible) and server logs are kept separately below.
        try {
          archiveArtifacts artifacts: 'reports/**, playwright-report/**, test-results/**, coverage/**, .ci/*.log', excludes: 'reports/expo-web/**, reports/expo-ios/**, reports/expo-android/**', allowEmptyArchive: true, fingerprint: true
        } catch (Throwable t) {
          currentBuild.result = 'FAILURE'
          echo "Archiving artefacts failed (${t.class.simpleName}: ${t.message}); the GitHub status is still published."
        }

        // HTML reports in the Jenkins sidebar (needs the "HTML Publisher" plugin). When the plugin is missing the
        // reports are still available as archived artifacts, and the log says so.
        try {
          def groups = ['chromium', 'firefox', 'webkit', 'branded', 'expo-web', 'responsive', 'a11y', 'visual', 'smoke']
          for (g in groups) {
            if (fileExists("playwright-report/${g}/index.html")) {
              publishHTML(target: [reportName: "Playwright ${g}", reportDir: "playwright-report/${g}", reportFiles: 'index.html', keepAll: true, allowMissing: true, alwaysLinkToLastBuild: true])
            }
          }
          if (fileExists('reports/coverage/index.html')) {
            publishHTML(target: [reportName: 'Coverage', reportDir: 'reports/coverage', reportFiles: 'index.html', keepAll: true, allowMissing: true, alwaysLinkToLastBuild: true])
          }
          if (fileExists('reports/lighthouse/mobile.report.html')) {
            publishHTML(target: [reportName: 'Lighthouse', reportDir: 'reports/lighthouse', reportFiles: 'mobile.report.html,desktop.report.html', keepAll: true, allowMissing: true])
          }
        } catch (Throwable t) {
          echo "HTML Publisher plugin unavailable or failed (${t.class.simpleName}); Playwright and Lighthouse reports are in the archived artifacts."
        }

        // Publish sanitised results to GitHub commit statuses (engineering/jenkins*). Uses the Jenkins credential
        // "github-status-token" (secret text, fine-grained token with only "Commit statuses: Read and write"). A missing
        // credential or a failed publish is reported in the log but never changes the build result, and the
        // published result is always this build's own, never an older success.
        catchError(buildResult: null, stageResult: null, message: 'Publishing Jenkins status to GitHub failed; the build result is unchanged') {
          withCredentials([string(credentialsId: 'github-status-token', variable: 'GITHUB_STATUS_TOKEN')]) {
            withEnv(["RESULT=${currentBuild.currentResult}", "JENKINS_JOB=${env.JOB_NAME}"]) {
              sh 'node scripts/ci/publish-status.mjs'
            }
          }
        }
      }
    }
    cleanup {
      // Stop the test servers whatever happened, and leave no listening processes on the agent.
      sh '''
        for f in .ci/next.pid .ci/expo-web.pid; do
          [ -f "$f" ] && kill "$(cat "$f")" 2>/dev/null || true
        done
        pkill -f "next start -p 3100" 2>/dev/null || true
        true
      '''
    }
    success { echo 'Pipeline passed. Every required stage ran and passed.' }
    failure { echo 'Pipeline failed. See the first failing stage; reports from stages that ran were still published.' }
    unstable { echo 'Pipeline unstable: tests ran and some failed. See the JUnit results.' }
  }
}
