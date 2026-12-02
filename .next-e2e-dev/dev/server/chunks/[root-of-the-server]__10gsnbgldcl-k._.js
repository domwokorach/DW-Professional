module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/node:fs/promises [external] (node:fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs/promises", () => require("node:fs/promises"));

module.exports = mod;
}),
"[externals]/node:os [external] (node:os, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:os", () => require("node:os"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/upload/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/contact.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$s3$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/s3.server.ts [app-route] (ecmascript)");
;
;
/**
 * Issues a short-lived presigned URL so the browser can upload a contact attachment straight to
 * the private S3 bucket. The file itself never passes through this server; /api/contact
 * re-verifies the stored object before using it.
 *
 * POST { filename: string, size: number } → { key, uploadUrl, contentType, expiresIn }
 */ // Soft per-instance rate limit, as for /api/contact.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;
const hits = new Map();
function rateLimited(ip) {
    const now = Date.now();
    if (hits.size > 500) hits.forEach((times, key)=>{
        if (times.every((t)=>now - t >= WINDOW_MS)) hits.delete(key);
    });
    const recent = (hits.get(ip) ?? []).filter((t)=>now - t < WINDOW_MS);
    recent.push(now);
    hits.set(ip, recent);
    return recent.length > MAX_PER_WINDOW;
}
const json = (body, status)=>Response.json(body, {
        status
    });
async function POST(request) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$s3$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getS3"])()) return json({
        error: 'unavailable'
    }, 503);
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (rateLimited(ip)) return json({
        error: 'rate_limited'
    }, 429);
    let body;
    try {
        body = await request.json();
    } catch  {
        return json({
            error: 'invalid_request'
        }, 400);
    }
    const { filename, size } = body ?? {};
    if (typeof filename !== 'string' || typeof size !== 'number' || !Number.isInteger(size) || filename.length > 255) {
        return json({
            error: 'invalid_request'
        }, 400);
    }
    const fileError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validateFile"])({
        name: filename,
        size
    });
    if (fileError) return json({
        errors: {
            file: fileError
        }
    }, 400);
    const contentType = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CONTENT_TYPES"][(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extensionOf"])(filename)];
    const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$s3$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["newUploadKey"])(filename);
    try {
        const uploadUrl = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$s3$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["presignUpload"])(key, contentType, size);
        return json({
            key,
            uploadUrl,
            contentType,
            expiresIn: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$s3$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UPLOAD_URL_TTL"]
        }, 200);
    } catch (err) {
        console.error('[upload] Could not create upload URL:', err.name);
        return json({
            error: 'upload_failed'
        }, 502);
    }
}
}),
"[project]/src/lib/contact.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Contact form rules shared by the browser form and the /api/contact route.
// The server re-runs every check; client validation is only for fast feedback.
__turbopack_context__.s([
    "ACCEPTED_EXTENSIONS",
    ()=>ACCEPTED_EXTENSIONS,
    "ACCEPT_ATTR",
    ()=>ACCEPT_ATTR,
    "CONTENT_TYPES",
    ()=>CONTENT_TYPES,
    "FILE_TOO_LARGE",
    ()=>FILE_TOO_LARGE,
    "MAX_FILE_BYTES",
    ()=>MAX_FILE_BYTES,
    "MAX_UPLOAD_BYTES",
    ()=>MAX_UPLOAD_BYTES,
    "MESSAGE_MAX",
    ()=>MESSAGE_MAX,
    "MESSAGE_MIN",
    ()=>MESSAGE_MIN,
    "PROJECT_TYPES",
    ()=>PROJECT_TYPES,
    "extensionOf",
    ()=>extensionOf,
    "fileTooLarge",
    ()=>fileTooLarge,
    "formatBytes",
    ()=>formatBytes,
    "matchesSignature",
    ()=>matchesSignature,
    "safeFilename",
    ()=>safeFilename,
    "validateField",
    ()=>validateField,
    "validateFields",
    ()=>validateFields,
    "validateFile",
    ()=>validateFile
]);
const PROJECT_TYPES = [
    'Website Development',
    'Web Application',
    'Full Stack Development',
    'Frontend Development',
    'Backend / API Development',
    'AI Application',
    'UI / UX Implementation',
    'Accessibility Improvement',
    'Performance Optimisation',
    'Consulting',
    'Recruitment',
    'Hiring Manager',
    'Other'
];
const MESSAGE_MAX = 2500;
const MESSAGE_MIN = 10;
const MAX_FILE_BYTES = 4 * 1024 * 1024;
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const ACCEPTED_EXTENSIONS = [
    '.pdf',
    '.doc',
    '.docx',
    '.png',
    '.jpg',
    '.jpeg',
    '.webp'
];
const ACCEPT_ATTR = ACCEPTED_EXTENSIONS.join(',');
const fileTooLarge = (max)=>`Please upload a file smaller than ${max / 1024 / 1024} MB.`;
const FILE_TOO_LARGE = fileTooLarge(MAX_FILE_BYTES);
const CONTENT_TYPES = {
    '.pdf': 'application/pdf',
    '.doc': 'application/msword',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp'
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// International-friendly: optional +, digits, spaces, dashes, dots and brackets.
const PHONE = /^\+?[\d\s\-().]+$/;
function validateField(field, raw) {
    const value = raw.trim();
    switch(field){
        case 'fullName':
            if (value.length < 2) return 'Please enter your full name.';
            if (value.length > 100) return 'Please keep your name under 100 characters.';
            return;
        case 'email':
            if (!value) return 'Please enter your email address.';
            if (value.length > 254 || !EMAIL.test(value)) return 'Please enter a valid email address.';
            return;
        case 'mobileNumber':
            {
                if (!value) return; // optional
                const digits = value.replace(/\D/g, '').length;
                if (!PHONE.test(value) || digits < 6 || digits > 15) return 'Please enter a valid phone number, including the country code if outside the UK.';
                return;
            }
        case 'company':
            if (value.length > 120) return 'Please keep the company name under 120 characters.';
            return;
        case 'projectType':
            if (!PROJECT_TYPES.includes(value)) return 'Please choose a project type.';
            return;
        case 'message':
            if (!value) return 'Please enter a message.';
            if (value.length < MESSAGE_MIN) return `Please add a little more detail (at least ${MESSAGE_MIN} characters).`;
            if (value.length > MESSAGE_MAX) return `Please keep your message under ${MESSAGE_MAX.toLocaleString('en-GB')} characters.`;
            return;
    }
}
function validateFields(fields) {
    const errors = {};
    for (const key of Object.keys(fields)){
        const error = validateField(key, fields[key]);
        if (error) errors[key] = error;
    }
    return errors;
}
const extensionOf = (name)=>{
    const dot = name.lastIndexOf('.');
    return dot === -1 ? '' : name.slice(dot).toLowerCase();
};
function validateFile(file, max = MAX_UPLOAD_BYTES) {
    if (!ACCEPTED_EXTENSIONS.includes(extensionOf(file.name))) {
        return 'Please upload a PDF, DOC, DOCX, PNG, JPG or WEBP file.';
    }
    if (file.size === 0) return 'That file appears to be empty.';
    if (file.size > max) return fileTooLarge(max);
}
function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
function safeFilename(name) {
    const base = name.split(/[\\/]/).pop() ?? 'attachment';
    const ext = extensionOf(base);
    const stem = base.slice(0, base.length - ext.length).replace(/[^\w.\- ]+/g, '_').replace(/\s+/g, ' ').trim().slice(0, 80) || 'attachment';
    return `${stem}${ext}`;
}
function matchesSignature(name, bytes) {
    const starts = (...sig)=>sig.every((b, i)=>bytes[i] === b);
    switch(extensionOf(name)){
        case '.pdf':
            return starts(0x25, 0x50, 0x44, 0x46); // %PDF
        case '.png':
            return starts(0x89, 0x50, 0x4e, 0x47);
        case '.jpg':
        case '.jpeg':
            return starts(0xff, 0xd8, 0xff);
        case '.webp':
            return starts(0x52, 0x49, 0x46, 0x46) && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50; // RIFF....WEBP
        case '.docx':
            return starts(0x50, 0x4b, 0x03, 0x04); // ZIP container
        case '.doc':
            return starts(0xd0, 0xcf, 0x11, 0xe0); // OLE2 container
        default:
            return false;
    }
}
}),
"[project]/src/lib/s3.server.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DOWNLOAD_URL_TTL",
    ()=>DOWNLOAD_URL_TTL,
    "UPLOAD_URL_TTL",
    ()=>UPLOAD_URL_TTL,
    "companiesS3Location",
    ()=>companiesS3Location,
    "deleteUpload",
    ()=>deleteUpload,
    "getCompaniesS3",
    ()=>getCompaniesS3,
    "getS3",
    ()=>getS3,
    "isUploadKey",
    ()=>isUploadKey,
    "newUploadKey",
    ()=>newUploadKey,
    "presignDownload",
    ()=>presignDownload,
    "presignUpload",
    ()=>presignUpload,
    "s3Client",
    ()=>s3Client,
    "verifyUpload",
    ()=>verifyUpload
]);
// Server-only: imported by API routes, never by client components, so the AWS SDK and
// credentials stay out of the browser bundle. Credentials come from the AWS SDK's default
// provider chain (AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY env vars locally, or an IAM role).
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$aws$2d$sdk$2f$client$2d$s3__$5b$external$5d$__$2840$aws$2d$sdk$2f$client$2d$s3$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$aws$2d$sdk$2f$client$2d$s3$29$__ = __turbopack_context__.i("[externals]/@aws-sdk/client-s3 [external] (@aws-sdk/client-s3, cjs, [project]/node_modules/@aws-sdk/client-s3)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$aws$2d$sdk$2f$s3$2d$request$2d$presigner$2f$dist$2d$es$2f$getSignedUrl$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@aws-sdk/s3-request-presigner/dist-es/getSignedUrl.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/contact.ts [app-route] (ecmascript)");
;
;
;
;
/** Contact attachments live under one private prefix; keys are generated here, never taken from filenames. */ const PREFIX = 'uploads/contact/';
const KEY_PATTERN = /^uploads\/contact\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|docx?|png|jpe?g|webp)$/;
const UPLOAD_URL_TTL = 300;
const DOWNLOAD_URL_TTL = 7 * 24 * 60 * 60;
let client = null;
function s3Client() {
    const region = process.env.AWS_REGION;
    if (!region) return null;
    const endpoint = process.env.AWS_S3_ENDPOINT || undefined;
    client ??= new __TURBOPACK__imported__module__$5b$externals$5d2f40$aws$2d$sdk$2f$client$2d$s3__$5b$external$5d$__$2840$aws$2d$sdk$2f$client$2d$s3$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$aws$2d$sdk$2f$client$2d$s3$29$__["S3Client"]({
        region,
        ...endpoint ? {
            endpoint,
            forcePathStyle: true
        } : {}
    });
    return client;
}
function getS3() {
    const bucket = process.env.AWS_S3_BUCKET_NAME;
    const c = s3Client();
    if (!bucket || !c) return null;
    return {
        client: c,
        bucket
    };
}
function companiesS3Location() {
    const bucket = process.env.AWS_S3_BUCKET;
    const key = process.env.AWS_S3_KEY;
    if (bucket && key) return {
        bucket,
        key
    };
    const uri = /^s3:\/\/([^/]+)\/(.+)$/.exec(process.env.COMPANIES_S3_URI ?? '');
    return uri ? {
        bucket: uri[1],
        key: uri[2]
    } : null;
}
function getCompaniesS3() {
    const location = companiesS3Location();
    const bucket = location?.bucket;
    const key = location?.key;
    const c = s3Client();
    if (!bucket || !key || !c) return null;
    return {
        client: c,
        bucket,
        key
    };
}
const newUploadKey = (filename)=>`${PREFIX}${(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])()}${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extensionOf"])(filename)}`;
const isUploadKey = (key)=>KEY_PATTERN.test(key);
async function presignUpload(key, contentType, size) {
    const s3 = getS3();
    if (!s3) throw new Error('S3 is not configured');
    const command = new __TURBOPACK__imported__module__$5b$externals$5d2f40$aws$2d$sdk$2f$client$2d$s3__$5b$external$5d$__$2840$aws$2d$sdk$2f$client$2d$s3$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$aws$2d$sdk$2f$client$2d$s3$29$__["PutObjectCommand"]({
        Bucket: s3.bucket,
        Key: key,
        ContentType: contentType,
        ContentLength: size
    });
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$aws$2d$sdk$2f$s3$2d$request$2d$presigner$2f$dist$2d$es$2f$getSignedUrl$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSignedUrl"])(s3.client, command, {
        expiresIn: UPLOAD_URL_TTL,
        signableHeaders: new Set([
            'content-type',
            'content-length'
        ])
    });
}
async function verifyUpload(key) {
    const s3 = getS3();
    if (!s3 || !isUploadKey(key)) return null;
    try {
        const head = await s3.client.send(new __TURBOPACK__imported__module__$5b$externals$5d2f40$aws$2d$sdk$2f$client$2d$s3__$5b$external$5d$__$2840$aws$2d$sdk$2f$client$2d$s3$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$aws$2d$sdk$2f$client$2d$s3$29$__["HeadObjectCommand"]({
            Bucket: s3.bucket,
            Key: key
        }));
        const size = head.ContentLength ?? 0;
        if (size <= 0 || size > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MAX_UPLOAD_BYTES"]) return null;
        const start = await s3.client.send(new __TURBOPACK__imported__module__$5b$externals$5d2f40$aws$2d$sdk$2f$client$2d$s3__$5b$external$5d$__$2840$aws$2d$sdk$2f$client$2d$s3$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$aws$2d$sdk$2f$client$2d$s3$29$__["GetObjectCommand"]({
            Bucket: s3.bucket,
            Key: key,
            Range: 'bytes=0-15'
        }));
        const bytes = await start.Body?.transformToByteArray();
        return bytes && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["matchesSignature"])(key, bytes) ? size : null;
    } catch (err) {
        console.error('[s3] Could not verify upload:', err.name);
        return null;
    }
}
async function presignDownload(key, filename) {
    const s3 = getS3();
    if (!s3) throw new Error('S3 is not configured');
    const command = new __TURBOPACK__imported__module__$5b$externals$5d2f40$aws$2d$sdk$2f$client$2d$s3__$5b$external$5d$__$2840$aws$2d$sdk$2f$client$2d$s3$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$aws$2d$sdk$2f$client$2d$s3$29$__["GetObjectCommand"]({
        Bucket: s3.bucket,
        Key: key,
        ResponseContentDisposition: `attachment; filename="${filename.replace(/"/g, '')}"`
    });
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$aws$2d$sdk$2f$s3$2d$request$2d$presigner$2f$dist$2d$es$2f$getSignedUrl$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSignedUrl"])(s3.client, command, {
        expiresIn: DOWNLOAD_URL_TTL
    });
}
async function deleteUpload(key) {
    const s3 = getS3();
    if (!s3 || !isUploadKey(key)) return;
    try {
        await s3.client.send(new __TURBOPACK__imported__module__$5b$externals$5d2f40$aws$2d$sdk$2f$client$2d$s3__$5b$external$5d$__$2840$aws$2d$sdk$2f$client$2d$s3$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$aws$2d$sdk$2f$client$2d$s3$29$__["DeleteObjectCommand"]({
            Bucket: s3.bucket,
            Key: key
        }));
    } catch (err) {
        console.error('[s3] Could not delete rejected upload:', err.name);
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__10gsnbgldcl-k._.js.map