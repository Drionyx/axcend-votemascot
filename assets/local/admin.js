(function () {
    'use strict';

    /**
     * @license
     * Copyright 2017 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */

    /**
     * @license
     * Copyright 2017 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    const stringToByteArray$1$1 = function (str) {
        // TODO(user): Use native implementations if/when available
        const out = [];
        let p = 0;
        for (let i = 0; i < str.length; i++) {
            let c = str.charCodeAt(i);
            if (c < 128) {
                out[p++] = c;
            }
            else if (c < 2048) {
                out[p++] = (c >> 6) | 192;
                out[p++] = (c & 63) | 128;
            }
            else if ((c & 0xfc00) === 0xd800 &&
                i + 1 < str.length &&
                (str.charCodeAt(i + 1) & 0xfc00) === 0xdc00) {
                // Surrogate Pair
                c = 0x10000 + ((c & 0x03ff) << 10) + (str.charCodeAt(++i) & 0x03ff);
                out[p++] = (c >> 18) | 240;
                out[p++] = ((c >> 12) & 63) | 128;
                out[p++] = ((c >> 6) & 63) | 128;
                out[p++] = (c & 63) | 128;
            }
            else {
                out[p++] = (c >> 12) | 224;
                out[p++] = ((c >> 6) & 63) | 128;
                out[p++] = (c & 63) | 128;
            }
        }
        return out;
    };
    /**
     * Turns an array of numbers into the string given by the concatenation of the
     * characters to which the numbers correspond.
     * @param bytes Array of numbers representing characters.
     * @return Stringification of the array.
     */
    const byteArrayToString = function (bytes) {
        // TODO(user): Use native implementations if/when available
        const out = [];
        let pos = 0, c = 0;
        while (pos < bytes.length) {
            const c1 = bytes[pos++];
            if (c1 < 128) {
                out[c++] = String.fromCharCode(c1);
            }
            else if (c1 > 191 && c1 < 224) {
                const c2 = bytes[pos++];
                out[c++] = String.fromCharCode(((c1 & 31) << 6) | (c2 & 63));
            }
            else if (c1 > 239 && c1 < 365) {
                // Surrogate Pair
                const c2 = bytes[pos++];
                const c3 = bytes[pos++];
                const c4 = bytes[pos++];
                const u = (((c1 & 7) << 18) | ((c2 & 63) << 12) | ((c3 & 63) << 6) | (c4 & 63)) -
                    0x10000;
                out[c++] = String.fromCharCode(0xd800 + (u >> 10));
                out[c++] = String.fromCharCode(0xdc00 + (u & 1023));
            }
            else {
                const c2 = bytes[pos++];
                const c3 = bytes[pos++];
                out[c++] = String.fromCharCode(((c1 & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
            }
        }
        return out.join('');
    };
    // We define it as an object literal instead of a class because a class compiled down to es5 can't
    // be treeshaked. https://github.com/rollup/rollup/issues/1691
    // Static lookup maps, lazily populated by init_()
    const base64 = {
        /**
         * Maps bytes to characters.
         */
        byteToCharMap_: null,
        /**
         * Maps characters to bytes.
         */
        charToByteMap_: null,
        /**
         * Maps bytes to websafe characters.
         * @private
         */
        byteToCharMapWebSafe_: null,
        /**
         * Maps websafe characters to bytes.
         * @private
         */
        charToByteMapWebSafe_: null,
        /**
         * Our default alphabet, shared between
         * ENCODED_VALS and ENCODED_VALS_WEBSAFE
         */
        ENCODED_VALS_BASE: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' + 'abcdefghijklmnopqrstuvwxyz' + '0123456789',
        /**
         * Our default alphabet. Value 64 (=) is special; it means "nothing."
         */
        get ENCODED_VALS() {
            return this.ENCODED_VALS_BASE + '+/=';
        },
        /**
         * Our websafe alphabet.
         */
        get ENCODED_VALS_WEBSAFE() {
            return this.ENCODED_VALS_BASE + '-_.';
        },
        /**
         * Whether this browser supports the atob and btoa functions. This extension
         * started at Mozilla but is now implemented by many browsers. We use the
         * ASSUME_* variables to avoid pulling in the full useragent detection library
         * but still allowing the standard per-browser compilations.
         *
         */
        HAS_NATIVE_SUPPORT: typeof atob === 'function',
        /**
         * Base64-encode an array of bytes.
         *
         * @param input An array of bytes (numbers with
         *     value in [0, 255]) to encode.
         * @param webSafe Boolean indicating we should use the
         *     alternative alphabet.
         * @return The base64 encoded string.
         */
        encodeByteArray(input, webSafe) {
            if (!Array.isArray(input)) {
                throw Error('encodeByteArray takes an array as a parameter');
            }
            this.init_();
            const byteToCharMap = webSafe
                ? this.byteToCharMapWebSafe_
                : this.byteToCharMap_;
            const output = [];
            for (let i = 0; i < input.length; i += 3) {
                const byte1 = input[i];
                const haveByte2 = i + 1 < input.length;
                const byte2 = haveByte2 ? input[i + 1] : 0;
                const haveByte3 = i + 2 < input.length;
                const byte3 = haveByte3 ? input[i + 2] : 0;
                const outByte1 = byte1 >> 2;
                const outByte2 = ((byte1 & 0x03) << 4) | (byte2 >> 4);
                let outByte3 = ((byte2 & 0x0f) << 2) | (byte3 >> 6);
                let outByte4 = byte3 & 0x3f;
                if (!haveByte3) {
                    outByte4 = 64;
                    if (!haveByte2) {
                        outByte3 = 64;
                    }
                }
                output.push(byteToCharMap[outByte1], byteToCharMap[outByte2], byteToCharMap[outByte3], byteToCharMap[outByte4]);
            }
            return output.join('');
        },
        /**
         * Base64-encode a string.
         *
         * @param input A string to encode.
         * @param webSafe If true, we should use the
         *     alternative alphabet.
         * @return The base64 encoded string.
         */
        encodeString(input, webSafe) {
            // Shortcut for Mozilla browsers that implement
            // a native base64 encoder in the form of "btoa/atob"
            if (this.HAS_NATIVE_SUPPORT && !webSafe) {
                return btoa(input);
            }
            return this.encodeByteArray(stringToByteArray$1$1(input), webSafe);
        },
        /**
         * Base64-decode a string.
         *
         * @param input to decode.
         * @param webSafe True if we should use the
         *     alternative alphabet.
         * @return string representing the decoded value.
         */
        decodeString(input, webSafe) {
            // Shortcut for Mozilla browsers that implement
            // a native base64 encoder in the form of "btoa/atob"
            if (this.HAS_NATIVE_SUPPORT && !webSafe) {
                return atob(input);
            }
            return byteArrayToString(this.decodeStringToByteArray(input, webSafe));
        },
        /**
         * Base64-decode a string.
         *
         * In base-64 decoding, groups of four characters are converted into three
         * bytes.  If the encoder did not apply padding, the input length may not
         * be a multiple of 4.
         *
         * In this case, the last group will have fewer than 4 characters, and
         * padding will be inferred.  If the group has one or two characters, it decodes
         * to one byte.  If the group has three characters, it decodes to two bytes.
         *
         * @param input Input to decode.
         * @param webSafe True if we should use the web-safe alphabet.
         * @return bytes representing the decoded value.
         */
        decodeStringToByteArray(input, webSafe) {
            this.init_();
            const charToByteMap = webSafe
                ? this.charToByteMapWebSafe_
                : this.charToByteMap_;
            const output = [];
            for (let i = 0; i < input.length;) {
                const byte1 = charToByteMap[input.charAt(i++)];
                const haveByte2 = i < input.length;
                const byte2 = haveByte2 ? charToByteMap[input.charAt(i)] : 0;
                ++i;
                const haveByte3 = i < input.length;
                const byte3 = haveByte3 ? charToByteMap[input.charAt(i)] : 64;
                ++i;
                const haveByte4 = i < input.length;
                const byte4 = haveByte4 ? charToByteMap[input.charAt(i)] : 64;
                ++i;
                if (byte1 == null || byte2 == null || byte3 == null || byte4 == null) {
                    throw new DecodeBase64StringError$1();
                }
                const outByte1 = (byte1 << 2) | (byte2 >> 4);
                output.push(outByte1);
                if (byte3 !== 64) {
                    const outByte2 = ((byte2 << 4) & 0xf0) | (byte3 >> 2);
                    output.push(outByte2);
                    if (byte4 !== 64) {
                        const outByte3 = ((byte3 << 6) & 0xc0) | byte4;
                        output.push(outByte3);
                    }
                }
            }
            return output;
        },
        /**
         * Lazy static initialization function. Called before
         * accessing any of the static map variables.
         * @private
         */
        init_() {
            if (!this.byteToCharMap_) {
                this.byteToCharMap_ = {};
                this.charToByteMap_ = {};
                this.byteToCharMapWebSafe_ = {};
                this.charToByteMapWebSafe_ = {};
                // We want quick mappings back and forth, so we precompute two maps.
                for (let i = 0; i < this.ENCODED_VALS.length; i++) {
                    this.byteToCharMap_[i] = this.ENCODED_VALS.charAt(i);
                    this.charToByteMap_[this.byteToCharMap_[i]] = i;
                    this.byteToCharMapWebSafe_[i] = this.ENCODED_VALS_WEBSAFE.charAt(i);
                    this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[i]] = i;
                    // Be forgiving when decoding and correctly decode both encodings.
                    if (i >= this.ENCODED_VALS_BASE.length) {
                        this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(i)] = i;
                        this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(i)] = i;
                    }
                }
            }
        }
    };
    /**
     * An error encountered while decoding base64 string.
     */
    class DecodeBase64StringError$1 extends Error {
        constructor() {
            super(...arguments);
            this.name = 'DecodeBase64StringError';
        }
    }
    /**
     * URL-safe base64 encoding
     */
    const base64Encode$1 = function (str) {
        const utf8Bytes = stringToByteArray$1$1(str);
        return base64.encodeByteArray(utf8Bytes, true);
    };
    /**
     * URL-safe base64 encoding (without "." padding in the end).
     * e.g. Used in JSON Web Token (JWT) parts.
     */
    const base64urlEncodeWithoutPadding$1 = function (str) {
        // Use base64url encoding and remove padding in the end (dot characters).
        return base64Encode$1(str).replace(/\./g, '');
    };
    /**
     * URL-safe base64 decoding
     *
     * NOTE: DO NOT use the global atob() function - it does NOT support the
     * base64Url variant encoding.
     *
     * @param str To be decoded
     * @return Decoded result, if possible
     */
    const base64Decode$1 = function (str) {
        try {
            return base64.decodeString(str, true);
        }
        catch (e) {
            console.error('base64Decode failed: ', e);
        }
        return null;
    };

    /**
     * @license
     * Copyright 2022 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    /**
     * Polyfill for `globalThis` object.
     * @returns the `globalThis` object for the given environment.
     * @public
     */
    function getGlobal() {
        if (typeof self !== 'undefined') {
            return self;
        }
        if (typeof window !== 'undefined') {
            return window;
        }
        if (typeof global !== 'undefined') {
            return global;
        }
        throw new Error('Unable to locate global object.');
    }

    /**
     * @license
     * Copyright 2022 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    const getDefaultsFromGlobal$1 = () => getGlobal().__FIREBASE_DEFAULTS__;
    /**
     * Attempt to read defaults from a JSON string provided to
     * process(.)env(.)__FIREBASE_DEFAULTS__ or a JSON file whose path is in
     * process(.)env(.)__FIREBASE_DEFAULTS_PATH__
     * The dots are in parens because certain compilers (Vite?) cannot
     * handle seeing that variable in comments.
     * See https://github.com/firebase/firebase-js-sdk/issues/6838
     */
    const getDefaultsFromEnvVariable = () => {
        if (typeof process === 'undefined' || typeof process.env === 'undefined') {
            return;
        }
        const defaultsJsonString = process.env.__FIREBASE_DEFAULTS__;
        if (defaultsJsonString) {
            return JSON.parse(defaultsJsonString);
        }
    };
    const getDefaultsFromCookie = () => {
        if (typeof document === 'undefined') {
            return;
        }
        let match;
        try {
            match = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
        }
        catch (e) {
            // Some environments such as Angular Universal SSR have a
            // `document` object but error on accessing `document.cookie`.
            return;
        }
        const decoded = match && base64Decode$1(match[1]);
        return decoded && JSON.parse(decoded);
    };
    /**
     * Get the __FIREBASE_DEFAULTS__ object. It checks in order:
     * (1) if such an object exists as a property of `globalThis`
     * (2) if such an object was provided on a shell environment variable
     * (3) if such an object exists in a cookie
     * @public
     */
    const getDefaults$1 = () => {
        try {
            return (getDefaultsFromGlobal$1() ||
                getDefaultsFromEnvVariable() ||
                getDefaultsFromCookie());
        }
        catch (e) {
            /**
             * Catch-all for being unable to get __FIREBASE_DEFAULTS__ due
             * to any environment case we have not accounted for. Log to
             * info instead of swallowing so we can find these unknown cases
             * and add paths for them if needed.
             */
            console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);
            return;
        }
    };
    /**
     * Returns Firebase app config stored in the __FIREBASE_DEFAULTS__ object.
     * @public
     */
    const getDefaultAppConfig = () => { var _a; return (_a = getDefaults$1()) === null || _a === void 0 ? void 0 : _a.config; };

    /**
     * @license
     * Copyright 2017 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    class Deferred$1 {
        constructor() {
            this.reject = () => { };
            this.resolve = () => { };
            this.promise = new Promise((resolve, reject) => {
                this.resolve = resolve;
                this.reject = reject;
            });
        }
        /**
         * Our API internals are not promiseified and cannot because our callback APIs have subtle expectations around
         * invoking promises inline, which Promises are forbidden to do. This method accepts an optional node-style callback
         * and returns a node-style callback which will resolve or reject the Deferred's promise.
         */
        wrapCallback(callback) {
            return (error, value) => {
                if (error) {
                    this.reject(error);
                }
                else {
                    this.resolve(value);
                }
                if (typeof callback === 'function') {
                    // Attaching noop handler just in case developer wasn't expecting
                    // promises
                    this.promise.catch(() => { });
                    // Some of our callbacks don't expect a value and our own tests
                    // assert that the parameter length is 1
                    if (callback.length === 1) {
                        callback(error);
                    }
                    else {
                        callback(error, value);
                    }
                }
            };
        }
    }
    /**
     * This method checks if indexedDB is supported by current browser/service worker context
     * @return true if indexedDB is supported by current browser/service worker context
     */
    function isIndexedDBAvailable() {
        try {
            return typeof indexedDB === 'object';
        }
        catch (e) {
            return false;
        }
    }
    /**
     * This method validates browser/sw context for indexedDB by opening a dummy indexedDB database and reject
     * if errors occur during the database open operation.
     *
     * @throws exception if current browser/sw context can't run idb.open (ex: Safari iframe, Firefox
     * private browsing)
     */
    function validateIndexedDBOpenable() {
        return new Promise((resolve, reject) => {
            try {
                let preExist = true;
                const DB_CHECK_NAME = 'validate-browser-context-for-indexeddb-analytics-module';
                const request = self.indexedDB.open(DB_CHECK_NAME);
                request.onsuccess = () => {
                    request.result.close();
                    // delete database only when it doesn't pre-exist
                    if (!preExist) {
                        self.indexedDB.deleteDatabase(DB_CHECK_NAME);
                    }
                    resolve(true);
                };
                request.onupgradeneeded = () => {
                    preExist = false;
                };
                request.onerror = () => {
                    var _a;
                    reject(((_a = request.error) === null || _a === void 0 ? void 0 : _a.message) || '');
                };
            }
            catch (error) {
                reject(error);
            }
        });
    }

    /**
     * @license
     * Copyright 2017 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    /**
     * @fileoverview Standardized Firebase Error.
     *
     * Usage:
     *
     *   // Typescript string literals for type-safe codes
     *   type Err =
     *     'unknown' |
     *     'object-not-found'
     *     ;
     *
     *   // Closure enum for type-safe error codes
     *   // at-enum {string}
     *   var Err = {
     *     UNKNOWN: 'unknown',
     *     OBJECT_NOT_FOUND: 'object-not-found',
     *   }
     *
     *   let errors: Map<Err, string> = {
     *     'generic-error': "Unknown error",
     *     'file-not-found': "Could not find file: {$file}",
     *   };
     *
     *   // Type-safe function - must pass a valid error code as param.
     *   let error = new ErrorFactory<Err>('service', 'Service', errors);
     *
     *   ...
     *   throw error.create(Err.GENERIC);
     *   ...
     *   throw error.create(Err.FILE_NOT_FOUND, {'file': fileName});
     *   ...
     *   // Service: Could not file file: foo.txt (service/file-not-found).
     *
     *   catch (e) {
     *     assert(e.message === "Could not find file: foo.txt.");
     *     if ((e as FirebaseError)?.code === 'service/file-not-found') {
     *       console.log("Could not read file: " + e['file']);
     *     }
     *   }
     */
    const ERROR_NAME = 'FirebaseError';
    // Based on code from:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error#Custom_Error_Types
    class FirebaseError extends Error {
        constructor(
        /** The error code for this error. */
        code, message, 
        /** Custom data for this error. */
        customData) {
            super(message);
            this.code = code;
            this.customData = customData;
            /** The custom name for all FirebaseErrors. */
            this.name = ERROR_NAME;
            // Fix For ES5
            // https://github.com/Microsoft/TypeScript-wiki/blob/master/Breaking-Changes.md#extending-built-ins-like-error-array-and-map-may-no-longer-work
            Object.setPrototypeOf(this, FirebaseError.prototype);
            // Maintains proper stack trace for where our error was thrown.
            // Only available on V8.
            if (Error.captureStackTrace) {
                Error.captureStackTrace(this, ErrorFactory.prototype.create);
            }
        }
    }
    class ErrorFactory {
        constructor(service, serviceName, errors) {
            this.service = service;
            this.serviceName = serviceName;
            this.errors = errors;
        }
        create(code, ...data) {
            const customData = data[0] || {};
            const fullCode = `${this.service}/${code}`;
            const template = this.errors[code];
            const message = template ? replaceTemplate(template, customData) : 'Error';
            // Service Name: Error message (service/code).
            const fullMessage = `${this.serviceName}: ${message} (${fullCode}).`;
            const error = new FirebaseError(fullCode, fullMessage, customData);
            return error;
        }
    }
    function replaceTemplate(template, data) {
        return template.replace(PATTERN, (_, key) => {
            const value = data[key];
            return value != null ? String(value) : `<${key}?>`;
        });
    }
    const PATTERN = /\{\$([^}]+)}/g;
    /**
     * Deep equal two objects. Support Arrays and Objects.
     */
    function deepEqual(a, b) {
        if (a === b) {
            return true;
        }
        const aKeys = Object.keys(a);
        const bKeys = Object.keys(b);
        for (const k of aKeys) {
            if (!bKeys.includes(k)) {
                return false;
            }
            const aProp = a[k];
            const bProp = b[k];
            if (isObject(aProp) && isObject(bProp)) {
                if (!deepEqual(aProp, bProp)) {
                    return false;
                }
            }
            else if (aProp !== bProp) {
                return false;
            }
        }
        for (const k of bKeys) {
            if (!aKeys.includes(k)) {
                return false;
            }
        }
        return true;
    }
    function isObject(thing) {
        return thing !== null && typeof thing === 'object';
    }

    /**
     * Component for service name T, e.g. `auth`, `auth-internal`
     */
    class Component$1 {
        /**
         *
         * @param name The public service name, e.g. app, auth, firestore, database
         * @param instanceFactory Service factory responsible for creating the public interface
         * @param type whether the service provided by the component is public or private
         */
        constructor(name, instanceFactory, type) {
            this.name = name;
            this.instanceFactory = instanceFactory;
            this.type = type;
            this.multipleInstances = false;
            /**
             * Properties to be added to the service namespace
             */
            this.serviceProps = {};
            this.instantiationMode = "LAZY" /* InstantiationMode.LAZY */;
            this.onInstanceCreated = null;
        }
        setInstantiationMode(mode) {
            this.instantiationMode = mode;
            return this;
        }
        setMultipleInstances(multipleInstances) {
            this.multipleInstances = multipleInstances;
            return this;
        }
        setServiceProps(props) {
            this.serviceProps = props;
            return this;
        }
        setInstanceCreatedCallback(callback) {
            this.onInstanceCreated = callback;
            return this;
        }
    }

    /**
     * @license
     * Copyright 2019 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    const DEFAULT_ENTRY_NAME$1 = '[DEFAULT]';

    /**
     * @license
     * Copyright 2019 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    /**
     * Provider for instance for service name T, e.g. 'auth', 'auth-internal'
     * NameServiceMapping[T] is an alias for the type of the instance
     */
    class Provider {
        constructor(name, container) {
            this.name = name;
            this.container = container;
            this.component = null;
            this.instances = new Map();
            this.instancesDeferred = new Map();
            this.instancesOptions = new Map();
            this.onInitCallbacks = new Map();
        }
        /**
         * @param identifier A provider can provide mulitple instances of a service
         * if this.component.multipleInstances is true.
         */
        get(identifier) {
            // if multipleInstances is not supported, use the default name
            const normalizedIdentifier = this.normalizeInstanceIdentifier(identifier);
            if (!this.instancesDeferred.has(normalizedIdentifier)) {
                const deferred = new Deferred$1();
                this.instancesDeferred.set(normalizedIdentifier, deferred);
                if (this.isInitialized(normalizedIdentifier) ||
                    this.shouldAutoInitialize()) {
                    // initialize the service if it can be auto-initialized
                    try {
                        const instance = this.getOrInitializeService({
                            instanceIdentifier: normalizedIdentifier
                        });
                        if (instance) {
                            deferred.resolve(instance);
                        }
                    }
                    catch (e) {
                        // when the instance factory throws an exception during get(), it should not cause
                        // a fatal error. We just return the unresolved promise in this case.
                    }
                }
            }
            return this.instancesDeferred.get(normalizedIdentifier).promise;
        }
        getImmediate(options) {
            var _a;
            // if multipleInstances is not supported, use the default name
            const normalizedIdentifier = this.normalizeInstanceIdentifier(options === null || options === void 0 ? void 0 : options.identifier);
            const optional = (_a = options === null || options === void 0 ? void 0 : options.optional) !== null && _a !== void 0 ? _a : false;
            if (this.isInitialized(normalizedIdentifier) ||
                this.shouldAutoInitialize()) {
                try {
                    return this.getOrInitializeService({
                        instanceIdentifier: normalizedIdentifier
                    });
                }
                catch (e) {
                    if (optional) {
                        return null;
                    }
                    else {
                        throw e;
                    }
                }
            }
            else {
                // In case a component is not initialized and should/can not be auto-initialized at the moment, return null if the optional flag is set, or throw
                if (optional) {
                    return null;
                }
                else {
                    throw Error(`Service ${this.name} is not available`);
                }
            }
        }
        getComponent() {
            return this.component;
        }
        setComponent(component) {
            if (component.name !== this.name) {
                throw Error(`Mismatching Component ${component.name} for Provider ${this.name}.`);
            }
            if (this.component) {
                throw Error(`Component for ${this.name} has already been provided`);
            }
            this.component = component;
            // return early without attempting to initialize the component if the component requires explicit initialization (calling `Provider.initialize()`)
            if (!this.shouldAutoInitialize()) {
                return;
            }
            // if the service is eager, initialize the default instance
            if (isComponentEager(component)) {
                try {
                    this.getOrInitializeService({ instanceIdentifier: DEFAULT_ENTRY_NAME$1 });
                }
                catch (e) {
                    // when the instance factory for an eager Component throws an exception during the eager
                    // initialization, it should not cause a fatal error.
                    // TODO: Investigate if we need to make it configurable, because some component may want to cause
                    // a fatal error in this case?
                }
            }
            // Create service instances for the pending promises and resolve them
            // NOTE: if this.multipleInstances is false, only the default instance will be created
            // and all promises with resolve with it regardless of the identifier.
            for (const [instanceIdentifier, instanceDeferred] of this.instancesDeferred.entries()) {
                const normalizedIdentifier = this.normalizeInstanceIdentifier(instanceIdentifier);
                try {
                    // `getOrInitializeService()` should always return a valid instance since a component is guaranteed. use ! to make typescript happy.
                    const instance = this.getOrInitializeService({
                        instanceIdentifier: normalizedIdentifier
                    });
                    instanceDeferred.resolve(instance);
                }
                catch (e) {
                    // when the instance factory throws an exception, it should not cause
                    // a fatal error. We just leave the promise unresolved.
                }
            }
        }
        clearInstance(identifier = DEFAULT_ENTRY_NAME$1) {
            this.instancesDeferred.delete(identifier);
            this.instancesOptions.delete(identifier);
            this.instances.delete(identifier);
        }
        // app.delete() will call this method on every provider to delete the services
        // TODO: should we mark the provider as deleted?
        async delete() {
            const services = Array.from(this.instances.values());
            await Promise.all([
                ...services
                    .filter(service => 'INTERNAL' in service) // legacy services
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    .map(service => service.INTERNAL.delete()),
                ...services
                    .filter(service => '_delete' in service) // modularized services
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    .map(service => service._delete())
            ]);
        }
        isComponentSet() {
            return this.component != null;
        }
        isInitialized(identifier = DEFAULT_ENTRY_NAME$1) {
            return this.instances.has(identifier);
        }
        getOptions(identifier = DEFAULT_ENTRY_NAME$1) {
            return this.instancesOptions.get(identifier) || {};
        }
        initialize(opts = {}) {
            const { options = {} } = opts;
            const normalizedIdentifier = this.normalizeInstanceIdentifier(opts.instanceIdentifier);
            if (this.isInitialized(normalizedIdentifier)) {
                throw Error(`${this.name}(${normalizedIdentifier}) has already been initialized`);
            }
            if (!this.isComponentSet()) {
                throw Error(`Component ${this.name} has not been registered yet`);
            }
            const instance = this.getOrInitializeService({
                instanceIdentifier: normalizedIdentifier,
                options
            });
            // resolve any pending promise waiting for the service instance
            for (const [instanceIdentifier, instanceDeferred] of this.instancesDeferred.entries()) {
                const normalizedDeferredIdentifier = this.normalizeInstanceIdentifier(instanceIdentifier);
                if (normalizedIdentifier === normalizedDeferredIdentifier) {
                    instanceDeferred.resolve(instance);
                }
            }
            return instance;
        }
        /**
         *
         * @param callback - a function that will be invoked  after the provider has been initialized by calling provider.initialize().
         * The function is invoked SYNCHRONOUSLY, so it should not execute any longrunning tasks in order to not block the program.
         *
         * @param identifier An optional instance identifier
         * @returns a function to unregister the callback
         */
        onInit(callback, identifier) {
            var _a;
            const normalizedIdentifier = this.normalizeInstanceIdentifier(identifier);
            const existingCallbacks = (_a = this.onInitCallbacks.get(normalizedIdentifier)) !== null && _a !== void 0 ? _a : new Set();
            existingCallbacks.add(callback);
            this.onInitCallbacks.set(normalizedIdentifier, existingCallbacks);
            const existingInstance = this.instances.get(normalizedIdentifier);
            if (existingInstance) {
                callback(existingInstance, normalizedIdentifier);
            }
            return () => {
                existingCallbacks.delete(callback);
            };
        }
        /**
         * Invoke onInit callbacks synchronously
         * @param instance the service instance`
         */
        invokeOnInitCallbacks(instance, identifier) {
            const callbacks = this.onInitCallbacks.get(identifier);
            if (!callbacks) {
                return;
            }
            for (const callback of callbacks) {
                try {
                    callback(instance, identifier);
                }
                catch (_a) {
                    // ignore errors in the onInit callback
                }
            }
        }
        getOrInitializeService({ instanceIdentifier, options = {} }) {
            let instance = this.instances.get(instanceIdentifier);
            if (!instance && this.component) {
                instance = this.component.instanceFactory(this.container, {
                    instanceIdentifier: normalizeIdentifierForFactory(instanceIdentifier),
                    options
                });
                this.instances.set(instanceIdentifier, instance);
                this.instancesOptions.set(instanceIdentifier, options);
                /**
                 * Invoke onInit listeners.
                 * Note this.component.onInstanceCreated is different, which is used by the component creator,
                 * while onInit listeners are registered by consumers of the provider.
                 */
                this.invokeOnInitCallbacks(instance, instanceIdentifier);
                /**
                 * Order is important
                 * onInstanceCreated() should be called after this.instances.set(instanceIdentifier, instance); which
                 * makes `isInitialized()` return true.
                 */
                if (this.component.onInstanceCreated) {
                    try {
                        this.component.onInstanceCreated(this.container, instanceIdentifier, instance);
                    }
                    catch (_a) {
                        // ignore errors in the onInstanceCreatedCallback
                    }
                }
            }
            return instance || null;
        }
        normalizeInstanceIdentifier(identifier = DEFAULT_ENTRY_NAME$1) {
            if (this.component) {
                return this.component.multipleInstances ? identifier : DEFAULT_ENTRY_NAME$1;
            }
            else {
                return identifier; // assume multiple instances are supported before the component is provided.
            }
        }
        shouldAutoInitialize() {
            return (!!this.component &&
                this.component.instantiationMode !== "EXPLICIT" /* InstantiationMode.EXPLICIT */);
        }
    }
    // undefined should be passed to the service factory for the default instance
    function normalizeIdentifierForFactory(identifier) {
        return identifier === DEFAULT_ENTRY_NAME$1 ? undefined : identifier;
    }
    function isComponentEager(component) {
        return component.instantiationMode === "EAGER" /* InstantiationMode.EAGER */;
    }

    /**
     * @license
     * Copyright 2019 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    /**
     * ComponentContainer that provides Providers for service name T, e.g. `auth`, `auth-internal`
     */
    class ComponentContainer {
        constructor(name) {
            this.name = name;
            this.providers = new Map();
        }
        /**
         *
         * @param component Component being added
         * @param overwrite When a component with the same name has already been registered,
         * if overwrite is true: overwrite the existing component with the new component and create a new
         * provider with the new component. It can be useful in tests where you want to use different mocks
         * for different tests.
         * if overwrite is false: throw an exception
         */
        addComponent(component) {
            const provider = this.getProvider(component.name);
            if (provider.isComponentSet()) {
                throw new Error(`Component ${component.name} has already been registered with ${this.name}`);
            }
            provider.setComponent(component);
        }
        addOrOverwriteComponent(component) {
            const provider = this.getProvider(component.name);
            if (provider.isComponentSet()) {
                // delete the existing provider from the container, so we can register the new component
                this.providers.delete(component.name);
            }
            this.addComponent(component);
        }
        /**
         * getProvider provides a type safe interface where it can only be called with a field name
         * present in NameServiceMapping interface.
         *
         * Firebase SDKs providing services should extend NameServiceMapping interface to register
         * themselves.
         */
        getProvider(name) {
            if (this.providers.has(name)) {
                return this.providers.get(name);
            }
            // create a Provider for a service that hasn't registered with Firebase
            const provider = new Provider(name, this);
            this.providers.set(name, provider);
            return provider;
        }
        getProviders() {
            return Array.from(this.providers.values());
        }
    }
    /**
     * The JS SDK supports 5 log levels and also allows a user the ability to
     * silence the logs altogether.
     *
     * The order is a follows:
     * DEBUG < VERBOSE < INFO < WARN < ERROR
     *
     * All of the log types above the current log level will be captured (i.e. if
     * you set the log level to `INFO`, errors will still be logged, but `DEBUG` and
     * `VERBOSE` logs will not)
     */
    var LogLevel;
    (function (LogLevel) {
        LogLevel[LogLevel["DEBUG"] = 0] = "DEBUG";
        LogLevel[LogLevel["VERBOSE"] = 1] = "VERBOSE";
        LogLevel[LogLevel["INFO"] = 2] = "INFO";
        LogLevel[LogLevel["WARN"] = 3] = "WARN";
        LogLevel[LogLevel["ERROR"] = 4] = "ERROR";
        LogLevel[LogLevel["SILENT"] = 5] = "SILENT";
    })(LogLevel || (LogLevel = {}));
    const levelStringToEnum = {
        'debug': LogLevel.DEBUG,
        'verbose': LogLevel.VERBOSE,
        'info': LogLevel.INFO,
        'warn': LogLevel.WARN,
        'error': LogLevel.ERROR,
        'silent': LogLevel.SILENT
    };
    /**
     * The default log level
     */
    const defaultLogLevel = LogLevel.INFO;
    /**
     * By default, `console.debug` is not displayed in the developer console (in
     * chrome). To avoid forcing users to have to opt-in to these logs twice
     * (i.e. once for firebase, and once in the console), we are sending `DEBUG`
     * logs to the `console.log` function.
     */
    const ConsoleMethod = {
        [LogLevel.DEBUG]: 'log',
        [LogLevel.VERBOSE]: 'log',
        [LogLevel.INFO]: 'info',
        [LogLevel.WARN]: 'warn',
        [LogLevel.ERROR]: 'error'
    };
    /**
     * The default log handler will forward DEBUG, VERBOSE, INFO, WARN, and ERROR
     * messages on to their corresponding console counterparts (if the log method
     * is supported by the current log level)
     */
    const defaultLogHandler$1 = (instance, logType, ...args) => {
        if (logType < instance.logLevel) {
            return;
        }
        const now = new Date().toISOString();
        const method = ConsoleMethod[logType];
        if (method) {
            console[method](`[${now}]  ${instance.name}:`, ...args);
        }
        else {
            throw new Error(`Attempted to log a message with an invalid logType (value: ${logType})`);
        }
    };
    class Logger {
        /**
         * Gives you an instance of a Logger to capture messages according to
         * Firebase's logging scheme.
         *
         * @param name The name that the logs will be associated with
         */
        constructor(name) {
            this.name = name;
            /**
             * The log level of the given Logger instance.
             */
            this._logLevel = defaultLogLevel;
            /**
             * The main (internal) log handler for the Logger instance.
             * Can be set to a new function in internal package code but not by user.
             */
            this._logHandler = defaultLogHandler$1;
            /**
             * The optional, additional, user-defined log handler for the Logger instance.
             */
            this._userLogHandler = null;
        }
        get logLevel() {
            return this._logLevel;
        }
        set logLevel(val) {
            if (!(val in LogLevel)) {
                throw new TypeError(`Invalid value "${val}" assigned to \`logLevel\``);
            }
            this._logLevel = val;
        }
        // Workaround for setter/getter having to be the same type.
        setLogLevel(val) {
            this._logLevel = typeof val === 'string' ? levelStringToEnum[val] : val;
        }
        get logHandler() {
            return this._logHandler;
        }
        set logHandler(val) {
            if (typeof val !== 'function') {
                throw new TypeError('Value assigned to `logHandler` must be a function');
            }
            this._logHandler = val;
        }
        get userLogHandler() {
            return this._userLogHandler;
        }
        set userLogHandler(val) {
            this._userLogHandler = val;
        }
        /**
         * The functions below are all based on the `console` interface
         */
        debug(...args) {
            this._userLogHandler && this._userLogHandler(this, LogLevel.DEBUG, ...args);
            this._logHandler(this, LogLevel.DEBUG, ...args);
        }
        log(...args) {
            this._userLogHandler &&
                this._userLogHandler(this, LogLevel.VERBOSE, ...args);
            this._logHandler(this, LogLevel.VERBOSE, ...args);
        }
        info(...args) {
            this._userLogHandler && this._userLogHandler(this, LogLevel.INFO, ...args);
            this._logHandler(this, LogLevel.INFO, ...args);
        }
        warn(...args) {
            this._userLogHandler && this._userLogHandler(this, LogLevel.WARN, ...args);
            this._logHandler(this, LogLevel.WARN, ...args);
        }
        error(...args) {
            this._userLogHandler && this._userLogHandler(this, LogLevel.ERROR, ...args);
            this._logHandler(this, LogLevel.ERROR, ...args);
        }
    }

    const instanceOfAny = (object, constructors) => constructors.some((c) => object instanceof c);

    let idbProxyableTypes;
    let cursorAdvanceMethods;
    // This is a function to prevent it throwing up in node environments.
    function getIdbProxyableTypes() {
        return (idbProxyableTypes ||
            (idbProxyableTypes = [
                IDBDatabase,
                IDBObjectStore,
                IDBIndex,
                IDBCursor,
                IDBTransaction,
            ]));
    }
    // This is a function to prevent it throwing up in node environments.
    function getCursorAdvanceMethods() {
        return (cursorAdvanceMethods ||
            (cursorAdvanceMethods = [
                IDBCursor.prototype.advance,
                IDBCursor.prototype.continue,
                IDBCursor.prototype.continuePrimaryKey,
            ]));
    }
    const cursorRequestMap = new WeakMap();
    const transactionDoneMap = new WeakMap();
    const transactionStoreNamesMap = new WeakMap();
    const transformCache = new WeakMap();
    const reverseTransformCache = new WeakMap();
    function promisifyRequest(request) {
        const promise = new Promise((resolve, reject) => {
            const unlisten = () => {
                request.removeEventListener('success', success);
                request.removeEventListener('error', error);
            };
            const success = () => {
                resolve(wrap(request.result));
                unlisten();
            };
            const error = () => {
                reject(request.error);
                unlisten();
            };
            request.addEventListener('success', success);
            request.addEventListener('error', error);
        });
        promise
            .then((value) => {
            // Since cursoring reuses the IDBRequest (*sigh*), we cache it for later retrieval
            // (see wrapFunction).
            if (value instanceof IDBCursor) {
                cursorRequestMap.set(value, request);
            }
            // Catching to avoid "Uncaught Promise exceptions"
        })
            .catch(() => { });
        // This mapping exists in reverseTransformCache but doesn't doesn't exist in transformCache. This
        // is because we create many promises from a single IDBRequest.
        reverseTransformCache.set(promise, request);
        return promise;
    }
    function cacheDonePromiseForTransaction(tx) {
        // Early bail if we've already created a done promise for this transaction.
        if (transactionDoneMap.has(tx))
            return;
        const done = new Promise((resolve, reject) => {
            const unlisten = () => {
                tx.removeEventListener('complete', complete);
                tx.removeEventListener('error', error);
                tx.removeEventListener('abort', error);
            };
            const complete = () => {
                resolve();
                unlisten();
            };
            const error = () => {
                reject(tx.error || new DOMException('AbortError', 'AbortError'));
                unlisten();
            };
            tx.addEventListener('complete', complete);
            tx.addEventListener('error', error);
            tx.addEventListener('abort', error);
        });
        // Cache it for later retrieval.
        transactionDoneMap.set(tx, done);
    }
    let idbProxyTraps = {
        get(target, prop, receiver) {
            if (target instanceof IDBTransaction) {
                // Special handling for transaction.done.
                if (prop === 'done')
                    return transactionDoneMap.get(target);
                // Polyfill for objectStoreNames because of Edge.
                if (prop === 'objectStoreNames') {
                    return target.objectStoreNames || transactionStoreNamesMap.get(target);
                }
                // Make tx.store return the only store in the transaction, or undefined if there are many.
                if (prop === 'store') {
                    return receiver.objectStoreNames[1]
                        ? undefined
                        : receiver.objectStore(receiver.objectStoreNames[0]);
                }
            }
            // Else transform whatever we get back.
            return wrap(target[prop]);
        },
        set(target, prop, value) {
            target[prop] = value;
            return true;
        },
        has(target, prop) {
            if (target instanceof IDBTransaction &&
                (prop === 'done' || prop === 'store')) {
                return true;
            }
            return prop in target;
        },
    };
    function replaceTraps(callback) {
        idbProxyTraps = callback(idbProxyTraps);
    }
    function wrapFunction(func) {
        // Due to expected object equality (which is enforced by the caching in `wrap`), we
        // only create one new func per func.
        // Edge doesn't support objectStoreNames (booo), so we polyfill it here.
        if (func === IDBDatabase.prototype.transaction &&
            !('objectStoreNames' in IDBTransaction.prototype)) {
            return function (storeNames, ...args) {
                const tx = func.call(unwrap(this), storeNames, ...args);
                transactionStoreNamesMap.set(tx, storeNames.sort ? storeNames.sort() : [storeNames]);
                return wrap(tx);
            };
        }
        // Cursor methods are special, as the behaviour is a little more different to standard IDB. In
        // IDB, you advance the cursor and wait for a new 'success' on the IDBRequest that gave you the
        // cursor. It's kinda like a promise that can resolve with many values. That doesn't make sense
        // with real promises, so each advance methods returns a new promise for the cursor object, or
        // undefined if the end of the cursor has been reached.
        if (getCursorAdvanceMethods().includes(func)) {
            return function (...args) {
                // Calling the original function with the proxy as 'this' causes ILLEGAL INVOCATION, so we use
                // the original object.
                func.apply(unwrap(this), args);
                return wrap(cursorRequestMap.get(this));
            };
        }
        return function (...args) {
            // Calling the original function with the proxy as 'this' causes ILLEGAL INVOCATION, so we use
            // the original object.
            return wrap(func.apply(unwrap(this), args));
        };
    }
    function transformCachableValue(value) {
        if (typeof value === 'function')
            return wrapFunction(value);
        // This doesn't return, it just creates a 'done' promise for the transaction,
        // which is later returned for transaction.done (see idbObjectHandler).
        if (value instanceof IDBTransaction)
            cacheDonePromiseForTransaction(value);
        if (instanceOfAny(value, getIdbProxyableTypes()))
            return new Proxy(value, idbProxyTraps);
        // Return the same value back if we're not going to transform it.
        return value;
    }
    function wrap(value) {
        // We sometimes generate multiple promises from a single IDBRequest (eg when cursoring), because
        // IDB is weird and a single IDBRequest can yield many responses, so these can't be cached.
        if (value instanceof IDBRequest)
            return promisifyRequest(value);
        // If we've already transformed this value before, reuse the transformed value.
        // This is faster, but it also provides object equality.
        if (transformCache.has(value))
            return transformCache.get(value);
        const newValue = transformCachableValue(value);
        // Not all types are transformed.
        // These may be primitive types, so they can't be WeakMap keys.
        if (newValue !== value) {
            transformCache.set(value, newValue);
            reverseTransformCache.set(newValue, value);
        }
        return newValue;
    }
    const unwrap = (value) => reverseTransformCache.get(value);

    /**
     * Open a database.
     *
     * @param name Name of the database.
     * @param version Schema version.
     * @param callbacks Additional callbacks.
     */
    function openDB(name, version, { blocked, upgrade, blocking, terminated } = {}) {
        const request = indexedDB.open(name, version);
        const openPromise = wrap(request);
        if (upgrade) {
            request.addEventListener('upgradeneeded', (event) => {
                upgrade(wrap(request.result), event.oldVersion, event.newVersion, wrap(request.transaction), event);
            });
        }
        if (blocked) {
            request.addEventListener('blocked', (event) => blocked(
            // Casting due to https://github.com/microsoft/TypeScript-DOM-lib-generator/pull/1405
            event.oldVersion, event.newVersion, event));
        }
        openPromise
            .then((db) => {
            if (terminated)
                db.addEventListener('close', () => terminated());
            if (blocking) {
                db.addEventListener('versionchange', (event) => blocking(event.oldVersion, event.newVersion, event));
            }
        })
            .catch(() => { });
        return openPromise;
    }

    const readMethods = ['get', 'getKey', 'getAll', 'getAllKeys', 'count'];
    const writeMethods = ['put', 'add', 'delete', 'clear'];
    const cachedMethods = new Map();
    function getMethod(target, prop) {
        if (!(target instanceof IDBDatabase &&
            !(prop in target) &&
            typeof prop === 'string')) {
            return;
        }
        if (cachedMethods.get(prop))
            return cachedMethods.get(prop);
        const targetFuncName = prop.replace(/FromIndex$/, '');
        const useIndex = prop !== targetFuncName;
        const isWrite = writeMethods.includes(targetFuncName);
        if (
        // Bail if the target doesn't exist on the target. Eg, getAll isn't in Edge.
        !(targetFuncName in (useIndex ? IDBIndex : IDBObjectStore).prototype) ||
            !(isWrite || readMethods.includes(targetFuncName))) {
            return;
        }
        const method = async function (storeName, ...args) {
            // isWrite ? 'readwrite' : undefined gzipps better, but fails in Edge :(
            const tx = this.transaction(storeName, isWrite ? 'readwrite' : 'readonly');
            let target = tx.store;
            if (useIndex)
                target = target.index(args.shift());
            // Must reject if op rejects.
            // If it's a write operation, must reject if tx.done rejects.
            // Must reject with op rejection first.
            // Must resolve with op value.
            // Must handle both promises (no unhandled rejections)
            return (await Promise.all([
                target[targetFuncName](...args),
                isWrite && tx.done,
            ]))[0];
        };
        cachedMethods.set(prop, method);
        return method;
    }
    replaceTraps((oldTraps) => ({
        ...oldTraps,
        get: (target, prop, receiver) => getMethod(target, prop) || oldTraps.get(target, prop, receiver),
        has: (target, prop) => !!getMethod(target, prop) || oldTraps.has(target, prop),
    }));

    /**
     * @license
     * Copyright 2019 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    class PlatformLoggerServiceImpl {
        constructor(container) {
            this.container = container;
        }
        // In initial implementation, this will be called by installations on
        // auth token refresh, and installations will send this string.
        getPlatformInfoString() {
            const providers = this.container.getProviders();
            // Loop through providers and get library/version pairs from any that are
            // version components.
            return providers
                .map(provider => {
                if (isVersionServiceProvider(provider)) {
                    const service = provider.getImmediate();
                    return `${service.library}/${service.version}`;
                }
                else {
                    return null;
                }
            })
                .filter(logString => logString)
                .join(' ');
        }
    }
    /**
     *
     * @param provider check if this provider provides a VersionService
     *
     * NOTE: Using Provider<'app-version'> is a hack to indicate that the provider
     * provides VersionService. The provider is not necessarily a 'app-version'
     * provider.
     */
    function isVersionServiceProvider(provider) {
        const component = provider.getComponent();
        return (component === null || component === void 0 ? void 0 : component.type) === "VERSION" /* ComponentType.VERSION */;
    }

    const name$o = "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
    const version$1 = "0.9.25";

    /**
     * @license
     * Copyright 2019 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    const logger = new Logger('https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js');

    const name$n = "@firebase/app-compat";

    const name$m = "@firebase/analytics-compat";

    const name$l = "@firebase/analytics";

    const name$k = "@firebase/app-check-compat";

    const name$j = "@firebase/app-check";

    const name$i = "@firebase/auth";

    const name$h = "@firebase/auth-compat";

    const name$g = "@firebase/database";

    const name$f = "@firebase/database-compat";

    const name$e = "@firebase/functions";

    const name$d = "@firebase/functions-compat";

    const name$c = "@firebase/installations";

    const name$b = "@firebase/installations-compat";

    const name$a = "@firebase/messaging";

    const name$9 = "@firebase/messaging-compat";

    const name$8 = "@firebase/performance";

    const name$7 = "@firebase/performance-compat";

    const name$6 = "@firebase/remote-config";

    const name$5 = "@firebase/remote-config-compat";

    const name$4 = "@firebase/storage";

    const name$3 = "@firebase/storage-compat";

    const name$2 = "@firebase/firestore";

    const name$1 = "@firebase/firestore-compat";

    const name$p = "firebase";
    const version$2 = "10.7.1";

    /**
     * @license
     * Copyright 2019 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    /**
     * The default app name
     *
     * @internal
     */
    const DEFAULT_ENTRY_NAME = '[DEFAULT]';
    const PLATFORM_LOG_STRING = {
        [name$o]: 'fire-core',
        [name$n]: 'fire-core-compat',
        [name$l]: 'fire-analytics',
        [name$m]: 'fire-analytics-compat',
        [name$j]: 'fire-app-check',
        [name$k]: 'fire-app-check-compat',
        [name$i]: 'fire-auth',
        [name$h]: 'fire-auth-compat',
        [name$g]: 'fire-rtdb',
        [name$f]: 'fire-rtdb-compat',
        [name$e]: 'fire-fn',
        [name$d]: 'fire-fn-compat',
        [name$c]: 'fire-iid',
        [name$b]: 'fire-iid-compat',
        [name$a]: 'fire-fcm',
        [name$9]: 'fire-fcm-compat',
        [name$8]: 'fire-perf',
        [name$7]: 'fire-perf-compat',
        [name$6]: 'fire-rc',
        [name$5]: 'fire-rc-compat',
        [name$4]: 'fire-gcs',
        [name$3]: 'fire-gcs-compat',
        [name$2]: 'fire-fst',
        [name$1]: 'fire-fst-compat',
        'fire-js': 'fire-js',
        [name$p]: 'fire-js-all'
    };

    /**
     * @license
     * Copyright 2019 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    /**
     * @internal
     */
    const _apps = new Map();
    /**
     * Registered components.
     *
     * @internal
     */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const _components = new Map();
    /**
     * @param component - the component being added to this app's container
     *
     * @internal
     */
    function _addComponent(app, component) {
        try {
            app.container.addComponent(component);
        }
        catch (e) {
            logger.debug(`Component ${component.name} failed to register with FirebaseApp ${app.name}`, e);
        }
    }
    /**
     *
     * @param component - the component to register
     * @returns whether or not the component is registered successfully
     *
     * @internal
     */
    function _registerComponent(component) {
        const componentName = component.name;
        if (_components.has(componentName)) {
            logger.debug(`There were multiple attempts to register component ${componentName}.`);
            return false;
        }
        _components.set(componentName, component);
        // add the component to existing app instances
        for (const app of _apps.values()) {
            _addComponent(app, component);
        }
        return true;
    }
    /**
     *
     * @param app - FirebaseApp instance
     * @param name - service name
     *
     * @returns the provider for the service with the matching name
     *
     * @internal
     */
    function _getProvider(app, name) {
        const heartbeatController = app.container
            .getProvider('heartbeat')
            .getImmediate({ optional: true });
        if (heartbeatController) {
            void heartbeatController.triggerHeartbeat();
        }
        return app.container.getProvider(name);
    }

    /**
     * @license
     * Copyright 2019 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    const ERRORS = {
        ["no-app" /* AppError.NO_APP */]: "No Firebase App '{$appName}' has been created - " +
            'call initializeApp() first',
        ["bad-app-name" /* AppError.BAD_APP_NAME */]: "Illegal App name: '{$appName}",
        ["duplicate-app" /* AppError.DUPLICATE_APP */]: "Firebase App named '{$appName}' already exists with different options or config",
        ["app-deleted" /* AppError.APP_DELETED */]: "Firebase App named '{$appName}' already deleted",
        ["no-options" /* AppError.NO_OPTIONS */]: 'Need to provide options, when not being deployed to hosting via source.',
        ["invalid-app-argument" /* AppError.INVALID_APP_ARGUMENT */]: 'firebase.{$appName}() takes either no argument or a ' +
            'Firebase App instance.',
        ["invalid-log-argument" /* AppError.INVALID_LOG_ARGUMENT */]: 'First argument to `onLog` must be null or a function.',
        ["idb-open" /* AppError.IDB_OPEN */]: 'Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.',
        ["idb-get" /* AppError.IDB_GET */]: 'Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.',
        ["idb-set" /* AppError.IDB_WRITE */]: 'Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.',
        ["idb-delete" /* AppError.IDB_DELETE */]: 'Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.'
    };
    const ERROR_FACTORY = new ErrorFactory('app', 'Firebase', ERRORS);

    /**
     * @license
     * Copyright 2019 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    class FirebaseAppImpl {
        constructor(options, config, container) {
            this._isDeleted = false;
            this._options = Object.assign({}, options);
            this._config = Object.assign({}, config);
            this._name = config.name;
            this._automaticDataCollectionEnabled =
                config.automaticDataCollectionEnabled;
            this._container = container;
            this.container.addComponent(new Component$1('app', () => this, "PUBLIC" /* ComponentType.PUBLIC */));
        }
        get automaticDataCollectionEnabled() {
            this.checkDestroyed();
            return this._automaticDataCollectionEnabled;
        }
        set automaticDataCollectionEnabled(val) {
            this.checkDestroyed();
            this._automaticDataCollectionEnabled = val;
        }
        get name() {
            this.checkDestroyed();
            return this._name;
        }
        get options() {
            this.checkDestroyed();
            return this._options;
        }
        get config() {
            this.checkDestroyed();
            return this._config;
        }
        get container() {
            return this._container;
        }
        get isDeleted() {
            return this._isDeleted;
        }
        set isDeleted(val) {
            this._isDeleted = val;
        }
        /**
         * This function will throw an Error if the App has already been deleted -
         * use before performing API actions on the App.
         */
        checkDestroyed() {
            if (this.isDeleted) {
                throw ERROR_FACTORY.create("app-deleted" /* AppError.APP_DELETED */, { appName: this._name });
            }
        }
    }

    /**
     * @license
     * Copyright 2019 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    /**
     * The current SDK version.
     *
     * @public
     */
    const SDK_VERSION = version$2;
    function initializeApp(_options, rawConfig = {}) {
        let options = _options;
        if (typeof rawConfig !== 'object') {
            const name = rawConfig;
            rawConfig = { name };
        }
        const config = Object.assign({ name: DEFAULT_ENTRY_NAME, automaticDataCollectionEnabled: false }, rawConfig);
        const name = config.name;
        if (typeof name !== 'string' || !name) {
            throw ERROR_FACTORY.create("bad-app-name" /* AppError.BAD_APP_NAME */, {
                appName: String(name)
            });
        }
        options || (options = getDefaultAppConfig());
        if (!options) {
            throw ERROR_FACTORY.create("no-options" /* AppError.NO_OPTIONS */);
        }
        const existingApp = _apps.get(name);
        if (existingApp) {
            // return the existing app if options and config deep equal the ones in the existing app.
            if (deepEqual(options, existingApp.options) &&
                deepEqual(config, existingApp.config)) {
                return existingApp;
            }
            else {
                throw ERROR_FACTORY.create("duplicate-app" /* AppError.DUPLICATE_APP */, { appName: name });
            }
        }
        const container = new ComponentContainer(name);
        for (const component of _components.values()) {
            container.addComponent(component);
        }
        const newApp = new FirebaseAppImpl(options, config, container);
        _apps.set(name, newApp);
        return newApp;
    }
    /**
     * Retrieves a {@link @firebase/app#FirebaseApp} instance.
     *
     * When called with no arguments, the default app is returned. When an app name
     * is provided, the app corresponding to that name is returned.
     *
     * An exception is thrown if the app being retrieved has not yet been
     * initialized.
     *
     * @example
     * ```javascript
     * // Return the default app
     * const app = getApp();
     * ```
     *
     * @example
     * ```javascript
     * // Return a named app
     * const otherApp = getApp("otherApp");
     * ```
     *
     * @param name - Optional name of the app to return. If no name is
     *   provided, the default is `"[DEFAULT]"`.
     *
     * @returns The app corresponding to the provided app name.
     *   If no app name is provided, the default app is returned.
     *
     * @public
     */
    function getApp(name = DEFAULT_ENTRY_NAME) {
        const app = _apps.get(name);
        if (!app && name === DEFAULT_ENTRY_NAME && getDefaultAppConfig()) {
            return initializeApp();
        }
        if (!app) {
            throw ERROR_FACTORY.create("no-app" /* AppError.NO_APP */, { appName: name });
        }
        return app;
    }
    /**
     * Registers a library's name and version for platform logging purposes.
     * @param library - Name of 1p or 3p library (e.g. firestore, angularfire)
     * @param version - Current version of that library.
     * @param variant - Bundle variant, e.g., node, rn, etc.
     *
     * @public
     */
    function registerVersion(libraryKeyOrName, version, variant) {
        var _a;
        // TODO: We can use this check to whitelist strings when/if we set up
        // a good whitelist system.
        let library = (_a = PLATFORM_LOG_STRING[libraryKeyOrName]) !== null && _a !== void 0 ? _a : libraryKeyOrName;
        if (variant) {
            library += `-${variant}`;
        }
        const libraryMismatch = library.match(/\s|\//);
        const versionMismatch = version.match(/\s|\//);
        if (libraryMismatch || versionMismatch) {
            const warning = [
                `Unable to register library "${library}" with version "${version}":`
            ];
            if (libraryMismatch) {
                warning.push(`library name "${library}" contains illegal characters (whitespace or "/")`);
            }
            if (libraryMismatch && versionMismatch) {
                warning.push('and');
            }
            if (versionMismatch) {
                warning.push(`version name "${version}" contains illegal characters (whitespace or "/")`);
            }
            logger.warn(warning.join(' '));
            return;
        }
        _registerComponent(new Component$1(`${library}-version`, () => ({ library, version }), "VERSION" /* ComponentType.VERSION */));
    }

    /**
     * @license
     * Copyright 2021 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    const DB_NAME = 'firebase-heartbeat-database';
    const DB_VERSION = 1;
    const STORE_NAME = 'firebase-heartbeat-store';
    let dbPromise = null;
    function getDbPromise() {
        if (!dbPromise) {
            dbPromise = openDB(DB_NAME, DB_VERSION, {
                upgrade: (db, oldVersion) => {
                    // We don't use 'break' in this switch statement, the fall-through
                    // behavior is what we want, because if there are multiple versions between
                    // the old version and the current version, we want ALL the migrations
                    // that correspond to those versions to run, not only the last one.
                    // eslint-disable-next-line default-case
                    switch (oldVersion) {
                        case 0:
                            db.createObjectStore(STORE_NAME);
                    }
                }
            }).catch(e => {
                throw ERROR_FACTORY.create("idb-open" /* AppError.IDB_OPEN */, {
                    originalErrorMessage: e.message
                });
            });
        }
        return dbPromise;
    }
    async function readHeartbeatsFromIndexedDB(app) {
        try {
            const db = await getDbPromise();
            const result = await db
                .transaction(STORE_NAME)
                .objectStore(STORE_NAME)
                .get(computeKey(app));
            return result;
        }
        catch (e) {
            if (e instanceof FirebaseError) {
                logger.warn(e.message);
            }
            else {
                const idbGetError = ERROR_FACTORY.create("idb-get" /* AppError.IDB_GET */, {
                    originalErrorMessage: e === null || e === void 0 ? void 0 : e.message
                });
                logger.warn(idbGetError.message);
            }
        }
    }
    async function writeHeartbeatsToIndexedDB(app, heartbeatObject) {
        try {
            const db = await getDbPromise();
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const objectStore = tx.objectStore(STORE_NAME);
            await objectStore.put(heartbeatObject, computeKey(app));
            await tx.done;
        }
        catch (e) {
            if (e instanceof FirebaseError) {
                logger.warn(e.message);
            }
            else {
                const idbGetError = ERROR_FACTORY.create("idb-set" /* AppError.IDB_WRITE */, {
                    originalErrorMessage: e === null || e === void 0 ? void 0 : e.message
                });
                logger.warn(idbGetError.message);
            }
        }
    }
    function computeKey(app) {
        return `${app.name}!${app.options.appId}`;
    }

    /**
     * @license
     * Copyright 2021 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    const MAX_HEADER_BYTES = 1024;
    // 30 days
    const STORED_HEARTBEAT_RETENTION_MAX_MILLIS = 30 * 24 * 60 * 60 * 1000;
    class HeartbeatServiceImpl {
        constructor(container) {
            this.container = container;
            /**
             * In-memory cache for heartbeats, used by getHeartbeatsHeader() to generate
             * the header string.
             * Stores one record per date. This will be consolidated into the standard
             * format of one record per user agent string before being sent as a header.
             * Populated from indexedDB when the controller is instantiated and should
             * be kept in sync with indexedDB.
             * Leave public for easier testing.
             */
            this._heartbeatsCache = null;
            const app = this.container.getProvider('app').getImmediate();
            this._storage = new HeartbeatStorageImpl(app);
            this._heartbeatsCachePromise = this._storage.read().then(result => {
                this._heartbeatsCache = result;
                return result;
            });
        }
        /**
         * Called to report a heartbeat. The function will generate
         * a HeartbeatsByUserAgent object, update heartbeatsCache, and persist it
         * to IndexedDB.
         * Note that we only store one heartbeat per day. So if a heartbeat for today is
         * already logged, subsequent calls to this function in the same day will be ignored.
         */
        async triggerHeartbeat() {
            var _a, _b;
            const platformLogger = this.container
                .getProvider('platform-logger')
                .getImmediate();
            // This is the "Firebase user agent" string from the platform logger
            // service, not the browser user agent.
            const agent = platformLogger.getPlatformInfoString();
            const date = getUTCDateString();
            if (((_a = this._heartbeatsCache) === null || _a === void 0 ? void 0 : _a.heartbeats) == null) {
                this._heartbeatsCache = await this._heartbeatsCachePromise;
                // If we failed to construct a heartbeats cache, then return immediately.
                if (((_b = this._heartbeatsCache) === null || _b === void 0 ? void 0 : _b.heartbeats) == null) {
                    return;
                }
            }
            // Do not store a heartbeat if one is already stored for this day
            // or if a header has already been sent today.
            if (this._heartbeatsCache.lastSentHeartbeatDate === date ||
                this._heartbeatsCache.heartbeats.some(singleDateHeartbeat => singleDateHeartbeat.date === date)) {
                return;
            }
            else {
                // There is no entry for this date. Create one.
                this._heartbeatsCache.heartbeats.push({ date, agent });
            }
            // Remove entries older than 30 days.
            this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter(singleDateHeartbeat => {
                const hbTimestamp = new Date(singleDateHeartbeat.date).valueOf();
                const now = Date.now();
                return now - hbTimestamp <= STORED_HEARTBEAT_RETENTION_MAX_MILLIS;
            });
            return this._storage.overwrite(this._heartbeatsCache);
        }
        /**
         * Returns a base64 encoded string which can be attached to the heartbeat-specific header directly.
         * It also clears all heartbeats from memory as well as in IndexedDB.
         *
         * NOTE: Consuming product SDKs should not send the header if this method
         * returns an empty string.
         */
        async getHeartbeatsHeader() {
            var _a;
            if (this._heartbeatsCache === null) {
                await this._heartbeatsCachePromise;
            }
            // If it's still null or the array is empty, there is no data to send.
            if (((_a = this._heartbeatsCache) === null || _a === void 0 ? void 0 : _a.heartbeats) == null ||
                this._heartbeatsCache.heartbeats.length === 0) {
                return '';
            }
            const date = getUTCDateString();
            // Extract as many heartbeats from the cache as will fit under the size limit.
            const { heartbeatsToSend, unsentEntries } = extractHeartbeatsForHeader(this._heartbeatsCache.heartbeats);
            const headerString = base64urlEncodeWithoutPadding$1(JSON.stringify({ version: 2, heartbeats: heartbeatsToSend }));
            // Store last sent date to prevent another being logged/sent for the same day.
            this._heartbeatsCache.lastSentHeartbeatDate = date;
            if (unsentEntries.length > 0) {
                // Store any unsent entries if they exist.
                this._heartbeatsCache.heartbeats = unsentEntries;
                // This seems more likely than emptying the array (below) to lead to some odd state
                // since the cache isn't empty and this will be called again on the next request,
                // and is probably safest if we await it.
                await this._storage.overwrite(this._heartbeatsCache);
            }
            else {
                this._heartbeatsCache.heartbeats = [];
                // Do not wait for this, to reduce latency.
                void this._storage.overwrite(this._heartbeatsCache);
            }
            return headerString;
        }
    }
    function getUTCDateString() {
        const today = new Date();
        // Returns date format 'YYYY-MM-DD'
        return today.toISOString().substring(0, 10);
    }
    function extractHeartbeatsForHeader(heartbeatsCache, maxSize = MAX_HEADER_BYTES) {
        // Heartbeats grouped by user agent in the standard format to be sent in
        // the header.
        const heartbeatsToSend = [];
        // Single date format heartbeats that are not sent.
        let unsentEntries = heartbeatsCache.slice();
        for (const singleDateHeartbeat of heartbeatsCache) {
            // Look for an existing entry with the same user agent.
            const heartbeatEntry = heartbeatsToSend.find(hb => hb.agent === singleDateHeartbeat.agent);
            if (!heartbeatEntry) {
                // If no entry for this user agent exists, create one.
                heartbeatsToSend.push({
                    agent: singleDateHeartbeat.agent,
                    dates: [singleDateHeartbeat.date]
                });
                if (countBytes(heartbeatsToSend) > maxSize) {
                    // If the header would exceed max size, remove the added heartbeat
                    // entry and stop adding to the header.
                    heartbeatsToSend.pop();
                    break;
                }
            }
            else {
                heartbeatEntry.dates.push(singleDateHeartbeat.date);
                // If the header would exceed max size, remove the added date
                // and stop adding to the header.
                if (countBytes(heartbeatsToSend) > maxSize) {
                    heartbeatEntry.dates.pop();
                    break;
                }
            }
            // Pop unsent entry from queue. (Skipped if adding the entry exceeded
            // quota and the loop breaks early.)
            unsentEntries = unsentEntries.slice(1);
        }
        return {
            heartbeatsToSend,
            unsentEntries
        };
    }
    class HeartbeatStorageImpl {
        constructor(app) {
            this.app = app;
            this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck();
        }
        async runIndexedDBEnvironmentCheck() {
            if (!isIndexedDBAvailable()) {
                return false;
            }
            else {
                return validateIndexedDBOpenable()
                    .then(() => true)
                    .catch(() => false);
            }
        }
        /**
         * Read all heartbeats.
         */
        async read() {
            const canUseIndexedDB = await this._canUseIndexedDBPromise;
            if (!canUseIndexedDB) {
                return { heartbeats: [] };
            }
            else {
                const idbHeartbeatObject = await readHeartbeatsFromIndexedDB(this.app);
                if (idbHeartbeatObject === null || idbHeartbeatObject === void 0 ? void 0 : idbHeartbeatObject.heartbeats) {
                    return idbHeartbeatObject;
                }
                else {
                    return { heartbeats: [] };
                }
            }
        }
        // overwrite the storage with the provided heartbeats
        async overwrite(heartbeatsObject) {
            var _a;
            const canUseIndexedDB = await this._canUseIndexedDBPromise;
            if (!canUseIndexedDB) {
                return;
            }
            else {
                const existingHeartbeatsObject = await this.read();
                return writeHeartbeatsToIndexedDB(this.app, {
                    lastSentHeartbeatDate: (_a = heartbeatsObject.lastSentHeartbeatDate) !== null && _a !== void 0 ? _a : existingHeartbeatsObject.lastSentHeartbeatDate,
                    heartbeats: heartbeatsObject.heartbeats
                });
            }
        }
        // add heartbeats
        async add(heartbeatsObject) {
            var _a;
            const canUseIndexedDB = await this._canUseIndexedDBPromise;
            if (!canUseIndexedDB) {
                return;
            }
            else {
                const existingHeartbeatsObject = await this.read();
                return writeHeartbeatsToIndexedDB(this.app, {
                    lastSentHeartbeatDate: (_a = heartbeatsObject.lastSentHeartbeatDate) !== null && _a !== void 0 ? _a : existingHeartbeatsObject.lastSentHeartbeatDate,
                    heartbeats: [
                        ...existingHeartbeatsObject.heartbeats,
                        ...heartbeatsObject.heartbeats
                    ]
                });
            }
        }
    }
    /**
     * Calculate bytes of a HeartbeatsByUserAgent array after being wrapped
     * in a platform logging header JSON object, stringified, and converted
     * to base 64.
     */
    function countBytes(heartbeatsCache) {
        // base64 has a restricted set of characters, all of which should be 1 byte.
        return base64urlEncodeWithoutPadding$1(
        // heartbeatsCache wrapper properties
        JSON.stringify({ version: 2, heartbeats: heartbeatsCache })).length;
    }

    /**
     * @license
     * Copyright 2019 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    function registerCoreComponents(variant) {
        _registerComponent(new Component$1('platform-logger', container => new PlatformLoggerServiceImpl(container), "PRIVATE" /* ComponentType.PRIVATE */));
        _registerComponent(new Component$1('heartbeat', container => new HeartbeatServiceImpl(container), "PRIVATE" /* ComponentType.PRIVATE */));
        // Register `app` package.
        registerVersion(name$o, version$1, variant);
        // BUILD_TARGET will be replaced by values like esm5, esm2017, cjs5, etc during the compilation
        registerVersion(name$o, version$1, 'esm2017');
        // Register platform SDK identifier (no version).
        registerVersion('fire-js', '');
    }

    /**
     * Firebase App
     *
     * @remarks This package coordinates the communication between the different Firebase components
     * @packageDocumentation
     */
    registerCoreComponents('');

    var name = "firebase";
    var version$3 = "10.7.1";

    /**
     * @license
     * Copyright 2020 Google LLC
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *   http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     */
    registerVersion(name, version$3, 'cdn');

    const i=!1,o="${JSCORE_VERSION}",assert=function(e,t){if(!e)throw assertionError(t)},assertionError=function(e){return new Error("Firebase Database ("+o+") INTERNAL ASSERT FAILED: "+e)},stringToByteArray$1=function(e){const t=[];let n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=63&i|128):55296==(64512&i)&&r+1<e.length&&56320==(64512&e.charCodeAt(r+1))?(i=65536+((1023&i)<<10)+(1023&e.charCodeAt(++r)),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=63&i|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=63&i|128);}return t},s={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:"function"==typeof atob,encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let t=0;t<e.length;t+=3){const i=e[t],o=t+1<e.length,s=o?e[t+1]:0,a=t+2<e.length,l=a?e[t+2]:0,h=i>>2,c=(3&i)<<4|s>>4;let d=(15&s)<<2|l>>6,u=63&l;a||(u=64,o||(d=64)),r.push(n[h],n[c],n[d],n[u]);}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(stringToByteArray$1(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):function(e){const t=[];let n=0,r=0;for(;n<e.length;){const i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){const o=e[n++];t[r++]=String.fromCharCode((31&i)<<6|63&o);}else if(i>239&&i<365){const o=((7&i)<<18|(63&e[n++])<<12|(63&e[n++])<<6|63&e[n++])-65536;t[r++]=String.fromCharCode(55296+(o>>10)),t[r++]=String.fromCharCode(56320+(1023&o));}else {const o=e[n++],s=e[n++];t[r++]=String.fromCharCode((15&i)<<12|(63&o)<<6|63&s);}}return t.join("")}(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let t=0;t<e.length;){const i=n[e.charAt(t++)],o=t<e.length?n[e.charAt(t)]:0;++t;const s=t<e.length?n[e.charAt(t)]:64;++t;const a=t<e.length?n[e.charAt(t)]:64;if(++t,null==i||null==o||null==s||null==a)throw new DecodeBase64StringError;const l=i<<2|o>>4;if(r.push(l),64!==s){const e=o<<4&240|s>>2;if(r.push(e),64!==a){const e=s<<6&192|a;r.push(e);}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e);}}};class DecodeBase64StringError extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError";}}const base64Encode=function(e){const t=stringToByteArray$1(e);return s.encodeByteArray(t,!0)},base64urlEncodeWithoutPadding=function(e){return base64Encode(e).replace(/\./g,"")},base64Decode=function(e){try{return s.decodeString(e,!0)}catch(e){console.error("base64Decode failed: ",e);}return null};function deepCopy(e){return deepExtend(void 0,e)}function deepExtend(e,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:return new Date(t.getTime());case Object:void 0===e&&(e={});break;case Array:e=[];break;default:return t}for(const n in t)t.hasOwnProperty(n)&&"__proto__"!==n&&(e[n]=deepExtend(e[n],t[n]));return e}const getDefaultsFromGlobal=()=>function getGlobal(){if("undefined"!=typeof self)return self;if("undefined"!=typeof window)return window;if("undefined"!=typeof global)return global;throw new Error("Unable to locate global object.")}().__FIREBASE_DEFAULTS__,getDefaults=()=>{try{return getDefaultsFromGlobal()||(()=>{if("undefined"==typeof process||void 0===process.env)return;const e=process.env.__FIREBASE_DEFAULTS__;return e?JSON.parse(e):void 0})()||(()=>{if("undefined"==typeof document)return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);}catch(e){return}const t=e&&base64Decode(e[1]);return t&&JSON.parse(t)})()}catch(e){return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`)}},getDefaultEmulatorHostnameAndPort=e=>{const t=(e=>{var t,n;return null===(n=null===(t=getDefaults())||void 0===t?void 0:t.emulatorHosts)||void 0===n?void 0:n[e]})(e);if(!t)return;const n=t.lastIndexOf(":");if(n<=0||n+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const r=parseInt(t.substring(n+1),10);return "["===t[0]?[t.substring(1,n-1),r]:[t.substring(0,n),r]};class Deferred{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t;}));}wrapCallback(e){return (t,n)=>{t?this.reject(t):this.resolve(n),"function"==typeof e&&(this.promise.catch((()=>{})),1===e.length?e(t):e(t,n));}}}function isMobileCordova(){return "undefined"!=typeof window&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(function getUA(){return "undefined"!=typeof navigator&&"string"==typeof navigator.userAgent?navigator.userAgent:""}())}function isNodeSdk(){return !0===i}function jsonEval(e){return JSON.parse(e)}function stringify(e){return JSON.stringify(e)}const decode=function(e){let t={},n={},r={},i="";try{const o=e.split(".");t=jsonEval(base64Decode(o[0])||""),n=jsonEval(base64Decode(o[1])||""),i=o[2],r=n.d||{},delete n.d;}catch(e){}return {header:t,claims:n,data:r,signature:i}};function contains(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function safeGet(e,t){return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0}function isEmpty(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return !1;return !0}function map(e,t,n){const r={};for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(r[i]=t.call(n,e[i],i,e));return r}class Sha1{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=64,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset();}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0;}compress_(e,t){t||(t=0);const n=this.W_;if("string"==typeof e)for(let r=0;r<16;r++)n[r]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let r=0;r<16;r++)n[r]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let e=16;e<80;e++){const t=n[e-3]^n[e-8]^n[e-14]^n[e-16];n[e]=4294967295&(t<<1|t>>>31);}let r,i,o=this.chain_[0],s=this.chain_[1],a=this.chain_[2],l=this.chain_[3],h=this.chain_[4];for(let e=0;e<80;e++){e<40?e<20?(r=l^s&(a^l),i=1518500249):(r=s^a^l,i=1859775393):e<60?(r=s&a|l&(s|a),i=2400959708):(r=s^a^l,i=3395469782);const t=(o<<5|o>>>27)+r+h+i+n[e]&4294967295;h=l,l=a,a=4294967295&(s<<30|s>>>2),s=o,o=t;}this.chain_[0]=this.chain_[0]+o&4294967295,this.chain_[1]=this.chain_[1]+s&4294967295,this.chain_[2]=this.chain_[2]+a&4294967295,this.chain_[3]=this.chain_[3]+l&4294967295,this.chain_[4]=this.chain_[4]+h&4294967295;}update(e,t){if(null==e)return;void 0===t&&(t=e.length);const n=t-this.blockSize;let r=0;const i=this.buf_;let o=this.inbuf_;for(;r<t;){if(0===o)for(;r<=n;)this.compress_(e,r),r+=this.blockSize;if("string"==typeof e){for(;r<t;)if(i[o]=e.charCodeAt(r),++o,++r,o===this.blockSize){this.compress_(i),o=0;break}}else for(;r<t;)if(i[o]=e[r],++o,++r,o===this.blockSize){this.compress_(i),o=0;break}}this.inbuf_=o,this.total_+=t;}digest(){const e=[];let t=8*this.total_;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let e=this.blockSize-1;e>=56;e--)this.buf_[e]=255&t,t/=256;this.compress_(this.buf_);let n=0;for(let t=0;t<5;t++)for(let r=24;r>=0;r-=8)e[n]=this.chain_[t]>>r&255,++n;return e}}function errorPrefix(e,t){return `${e} failed: ${t} argument `}const stringLength=function(e){let t=0;for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);r<128?t++:r<2048?t+=2:r>=55296&&r<=56319?(t+=4,n++):t+=3;}return t};function getModularInstance(e){return e&&e._delegate?e._delegate:e}class Component{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null;}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}var a;!function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT";}(a||(a={}));const l={debug:a.DEBUG,verbose:a.VERBOSE,info:a.INFO,warn:a.WARN,error:a.ERROR,silent:a.SILENT},h=a.INFO,c={[a.DEBUG]:"log",[a.VERBOSE]:"log",[a.INFO]:"info",[a.WARN]:"warn",[a.ERROR]:"error"},defaultLogHandler=(e,t,...n)=>{if(t<e.logLevel)return;const r=(new Date).toISOString(),i=c[t];if(!i)throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`);console[i](`[${r}]  ${e.name}:`,...n);};const d="@firebase/database";let u="";function setSDKVersion(e){u=e;}class DOMStorageWrapper{constructor(e){this.domStorage_=e,this.prefix_="firebase:";}set(e,t){null==t?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),stringify(t));}get(e){const t=this.domStorage_.getItem(this.prefixedName_(e));return null==t?null:jsonEval(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e));}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}class MemoryStorage{constructor(){this.cache_={},this.isInMemoryStorage=!0;}set(e,t){null==t?delete this.cache_[e]:this.cache_[e]=t;}get(e){return contains(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e];}}const createStoragefor=function(e){try{if("undefined"!=typeof window&&void 0!==window[e]){const t=window[e];return t.setItem("firebase:sentinel","cache"),t.removeItem("firebase:sentinel"),new DOMStorageWrapper(t)}}catch(e){}return new MemoryStorage},p=createStoragefor("localStorage"),_=createStoragefor("sessionStorage"),m=new class Logger{constructor(e){this.name=e,this._logLevel=h,this._logHandler=defaultLogHandler,this._userLogHandler=null;}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in a))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e;}setLogLevel(e){this._logLevel="string"==typeof e?l[e]:e;}get logHandler(){return this._logHandler}set logHandler(e){if("function"!=typeof e)throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e;}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e;}debug(...e){this._userLogHandler&&this._userLogHandler(this,a.DEBUG,...e),this._logHandler(this,a.DEBUG,...e);}log(...e){this._userLogHandler&&this._userLogHandler(this,a.VERBOSE,...e),this._logHandler(this,a.VERBOSE,...e);}info(...e){this._userLogHandler&&this._userLogHandler(this,a.INFO,...e),this._logHandler(this,a.INFO,...e);}warn(...e){this._userLogHandler&&this._userLogHandler(this,a.WARN,...e),this._logHandler(this,a.WARN,...e);}error(...e){this._userLogHandler&&this._userLogHandler(this,a.ERROR,...e),this._logHandler(this,a.ERROR,...e);}}("@firebase/database"),f=function(){let e=1;return function(){return e++}}(),sha1=function(e){const t=function(e){const t=[];let n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);if(i>=55296&&i<=56319){const t=i-55296;r++,assert(r<e.length,"Surrogate pair missing trail surrogate."),i=65536+(t<<10)+(e.charCodeAt(r)-56320);}i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=63&i|128):i<65536?(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=63&i|128):(t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=63&i|128);}return t}(e),n=new Sha1;n.update(t);const r=n.digest();return s.encodeByteArray(r)},buildLogMessage_=function(...e){let t="";for(let n=0;n<e.length;n++){const r=e[n];Array.isArray(r)||r&&"object"==typeof r&&"number"==typeof r.length?t+=buildLogMessage_.apply(null,r):t+="object"==typeof r?stringify(r):r,t+=" ";}return t};let y=null,g$1=!0;const enableLogging$1=function(e,t){assert(!t||!0===e||!1===e,"Can't turn on custom loggers persistently."),!0===e?(m.logLevel=a.VERBOSE,y=m.log.bind(m),t&&_.set("logging_enabled",!0)):"function"==typeof e?y=e:(y=null,_.remove("logging_enabled"));},log=function(...e){if(!0===g$1&&(g$1=!1,null===y&&!0===_.get("logging_enabled")&&enableLogging$1(!0)),y){const t=buildLogMessage_.apply(null,e);y(t);}},logWrapper=function(e){return function(...t){log(e,...t);}},error=function(...e){const t="FIREBASE INTERNAL ERROR: "+buildLogMessage_(...e);m.error(t);},fatal=function(...e){const t=`FIREBASE FATAL ERROR: ${buildLogMessage_(...e)}`;throw m.error(t),new Error(t)},warn=function(...e){const t="FIREBASE WARNING: "+buildLogMessage_(...e);m.warn(t);},isInvalidJSONNumber=function(e){return "number"==typeof e&&(e!=e||e===Number.POSITIVE_INFINITY||e===Number.NEGATIVE_INFINITY)},v="[MIN_NAME]",C="[MAX_NAME]",nameCompare=function(e,t){if(e===t)return 0;if(e===v||t===C)return -1;if(t===v||e===C)return 1;{const n=tryParseInt(e),r=tryParseInt(t);return null!==n?null!==r?n-r==0?e.length-t.length:n-r:-1:null!==r?1:e<t?-1:1}},stringCompare=function(e,t){return e===t?0:e<t?-1:1},requireKey=function(e,t){if(t&&e in t)return t[e];throw new Error("Missing required key ("+e+") in object: "+stringify(t))},ObjectToUniqueKey=function(e){if("object"!=typeof e||null===e)return stringify(e);const t=[];for(const n in e)t.push(n);t.sort();let n="{";for(let r=0;r<t.length;r++)0!==r&&(n+=","),n+=stringify(t[r]),n+=":",n+=ObjectToUniqueKey(e[t[r]]);return n+="}",n},splitStringBySize=function(e,t){const n=e.length;if(n<=t)return [e];const r=[];for(let i=0;i<n;i+=t)i+t>n?r.push(e.substring(i,n)):r.push(e.substring(i,i+t));return r};function each(e,t){for(const n in e)e.hasOwnProperty(n)&&t(n,e[n]);}const doubleToIEEE754String=function(e){assert(!isInvalidJSONNumber(e),"Invalid JSON number");const t=1023;let n,r,i,o,s;0===e?(r=0,i=0,n=1/e==-1/0?1:0):(n=e<0,(e=Math.abs(e))>=Math.pow(2,-1022)?(o=Math.min(Math.floor(Math.log(e)/Math.LN2),t),r=o+t,i=Math.round(e*Math.pow(2,52-o)-Math.pow(2,52))):(r=0,i=Math.round(e/Math.pow(2,-1074))));const a=[];for(s=52;s;s-=1)a.push(i%2?1:0),i=Math.floor(i/2);for(s=11;s;s-=1)a.push(r%2?1:0),r=Math.floor(r/2);a.push(n?1:0),a.reverse();const l=a.join("");let h="";for(s=0;s<64;s+=8){let e=parseInt(l.substr(s,8),2).toString(16);1===e.length&&(e="0"+e),h+=e;}return h.toLowerCase()};const w=new RegExp("^-?(0*)\\d{1,10}$"),tryParseInt=function(e){if(w.test(e)){const t=Number(e);if(t>=-2147483648&&t<=2147483647)return t}return null},exceptionGuard=function(e){try{e();}catch(e){setTimeout((()=>{const t=e.stack||"";throw warn("Exception was thrown by user callback.",t),e}),Math.floor(0));}},setTimeoutNonBlocking=function(e,t){const n=setTimeout(e,t);return "number"==typeof n&&"undefined"!=typeof Deno&&Deno.unrefTimer?Deno.unrefTimer(n):"object"==typeof n&&n.unref&&n.unref(),n};class AppCheckTokenProvider{constructor(e,t){this.appName_=e,this.appCheckProvider=t,this.appCheck=null==t?void 0:t.getImmediate({optional:!0}),this.appCheck||null==t||t.get().then((e=>this.appCheck=e));}getToken(e){return this.appCheck?this.appCheck.getToken(e):new Promise(((t,n)=>{setTimeout((()=>{this.appCheck?this.getToken(e).then(t,n):t(null);}),0);}))}addTokenChangeListener(e){var t;null===(t=this.appCheckProvider)||void 0===t||t.get().then((t=>t.addTokenListener(e)));}notifyForInvalidToken(){warn(`Provided AppCheck credentials for the app named "${this.appName_}" are invalid. This usually indicates your app was not initialized correctly.`);}}class FirebaseAuthTokenProvider{constructor(e,t,n){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=n,this.auth_=null,this.auth_=n.getImmediate({optional:!0}),this.auth_||n.onInit((e=>this.auth_=e));}getToken(e){return this.auth_?this.auth_.getToken(e).catch((e=>e&&"auth/token-not-initialized"===e.code?(log("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(e))):new Promise(((t,n)=>{setTimeout((()=>{this.auth_?this.getToken(e).then(t,n):t(null);}),0);}))}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then((t=>t.addAuthTokenListener(e)));}removeTokenChangeListener(e){this.authProvider_.get().then((t=>t.removeAuthTokenListener(e)));}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',warn(e);}}class EmulatorTokenProvider{constructor(e){this.accessToken=e;}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken);}removeTokenChangeListener(e){}notifyForInvalidToken(){}}EmulatorTokenProvider.OWNER="owner";const T=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/;class RepoInfo{constructor(e,t,n,r,i=!1,o="",s=!1,a=!1){this.secure=t,this.namespace=n,this.webSocketOnly=r,this.nodeAdmin=i,this.persistenceKey=o,this.includeNamespaceInQueryParams=s,this.isUsingEmulator=a,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=p.get("host:"+e)||this._host;}isCacheableHost(){return "s-"===this.internalHost.substr(0,2)}isCustomHost(){return "firebaseio.com"!==this._domain&&"firebaseio-demo.com"!==this._domain}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&p.set("host:"+this._host,this.internalHost));}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return `${e}${this.host}/${t}`}}function repoInfoConnectionURL(e,t,n){let r;if(assert("string"==typeof t,"typeof type must == string"),assert("object"==typeof n,"typeof params must == object"),"websocket"===t)r=(e.secure?"wss://":"ws://")+e.internalHost+"/.ws?";else {if("long_polling"!==t)throw new Error("Unknown connection type: "+t);r=(e.secure?"https://":"http://")+e.internalHost+"/.lp?";}(function repoInfoNeedsQueryParam(e){return e.host!==e.internalHost||e.isCustomHost()||e.includeNamespaceInQueryParams})(e)&&(n.ns=e.namespace);const i=[];return each(n,((e,t)=>{i.push(e+"="+t);})),r+i.join("&")}class StatsCollection{constructor(){this.counters_={};}incrementCounter(e,t=1){contains(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t;}get(){return deepCopy(this.counters_)}}const E={},S={};function statsManagerGetCollection(e){const t=e.toString();return E[t]||(E[t]=new StatsCollection),E[t]}class PacketReceiver{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null;}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null);}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){const e=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let t=0;t<e.length;++t)e[t]&&exceptionGuard((()=>{this.onMessage_(e[t]);}));if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++;}}}class BrowserPollConnection{constructor(e,t,n,r,i,o,s){this.connId=e,this.repoInfo=t,this.applicationId=n,this.appCheckToken=r,this.authToken=i,this.transportSessionId=o,this.lastSessionId=s,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=logWrapper(e),this.stats_=statsManagerGetCollection(t),this.urlFn=e=>(this.appCheckToken&&(e.ac=this.appCheckToken),repoInfoConnectionURL(t,"long_polling",e));}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new PacketReceiver(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout((()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null;}),Math.floor(3e4)),function(e){if("complete"===document.readyState)e();else {let t=!1;const wrappedFn=function(){document.body?t||(t=!0,e()):setTimeout(wrappedFn,Math.floor(10));};document.addEventListener?(document.addEventListener("DOMContentLoaded",wrappedFn,!1),window.addEventListener("load",wrappedFn,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",(()=>{"complete"===document.readyState&&wrappedFn();})),window.attachEvent("onload",wrappedFn));}}((()=>{if(this.isClosed_)return;this.scriptTagHolder=new FirebaseIFrameScriptHolder(((...e)=>{const[t,n,r,i,o]=e;if(this.incrementIncomingBytes_(e),this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,"start"===t)this.id=n,this.password=r;else {if("close"!==t)throw new Error("Unrecognized command received: "+t);n?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(n,(()=>{this.onClosed_();}))):this.onClosed_();}}),((...e)=>{const[t,n]=e;this.incrementIncomingBytes_(e),this.myPacketOrderer.handleResponse(t,n);}),(()=>{this.onClosed_();}),this.urlFn);const e={start:"t"};e.ser=Math.floor(1e8*Math.random()),this.scriptTagHolder.uniqueCallbackIdentifier&&(e.cb=this.scriptTagHolder.uniqueCallbackIdentifier),e.v="5",this.transportSessionId&&(e.s=this.transportSessionId),this.lastSessionId&&(e.ls=this.lastSessionId),this.applicationId&&(e.p=this.applicationId),this.appCheckToken&&(e.ac=this.appCheckToken),"undefined"!=typeof location&&location.hostname&&T.test(location.hostname)&&(e.r="f");const t=this.urlFn(e);this.log_("Connecting via long-poll to "+t),this.scriptTagHolder.addTag(t,(()=>{}));}));}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password);}static forceAllow(){BrowserPollConnection.forceAllow_=!0;}static forceDisallow(){BrowserPollConnection.forceDisallow_=!0;}static isAvailable(){return !!BrowserPollConnection.forceAllow_||!(BrowserPollConnection.forceDisallow_||"undefined"==typeof document||null==document.createElement||"object"==typeof window&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href)||"object"==typeof Windows&&"object"==typeof Windows.UI)}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null);}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null));}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_());}send(e){const t=stringify(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const n=base64Encode(t),r=splitStringBySize(n,1840);for(let e=0;e<r.length;e++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,r.length,r[e]),this.curSegmentNum++;}addDisconnectPingFrame(e,t){this.myDisconnFrame=document.createElement("iframe");const n={dframe:"t"};n.id=e,n.pw=t,this.myDisconnFrame.src=this.urlFn(n),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame);}incrementIncomingBytes_(e){const t=stringify(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t);}}class FirebaseIFrameScriptHolder{constructor(e,t,n,r){this.onDisconnect=n,this.urlFn=r,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(1e8*Math.random()),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=f(),window["pLPCommand"+this.uniqueCallbackIdentifier]=e,window["pRTLPCB"+this.uniqueCallbackIdentifier]=t,this.myIFrame=FirebaseIFrameScriptHolder.createIFrame_();let n="";if(this.myIFrame.src&&"javascript:"===this.myIFrame.src.substr(0,"javascript:".length)){n='<script>document.domain="'+document.domain+'";<\/script>';}const r="<html><body>"+n+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(r),this.myIFrame.doc.close();}catch(e){log("frame writing exception"),e.stack&&log(e.stack),log(e);}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",!document.body)throw "Document body has not initialized. Wait to initialize Firebase until after the document is ready.";document.body.appendChild(e);try{e.contentWindow.document||log("No IE domain setting required");}catch(t){const n=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+n+"';document.close();})())";}return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout((()=>{null!==this.myIFrame&&(document.body.removeChild(this.myIFrame),this.myIFrame=null);}),Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e());}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e.id=this.myID,e.pw=this.myPW,e.ser=this.currentSerial;let t=this.urlFn(e),n="",r=0;for(;this.pendingSegs.length>0;){if(!(this.pendingSegs[0].d.length+30+n.length<=1870))break;{const e=this.pendingSegs.shift();n=n+"&seg"+r+"="+e.seg+"&ts"+r+"="+e.ts+"&d"+r+"="+e.d,r++;}}return t+=n,this.addLongPollTag_(t,this.currentSerial),!0}return !1}enqueueSegment(e,t,n){this.pendingSegs.push({seg:e,ts:t,d:n}),this.alive&&this.newRequest_();}addLongPollTag_(e,t){this.outstandingRequests.add(t);const doNewRequest=()=>{this.outstandingRequests.delete(t),this.newRequest_();},n=setTimeout(doNewRequest,Math.floor(25e3));this.addTag(e,(()=>{clearTimeout(n),doNewRequest();}));}addTag(e,t){setTimeout((()=>{try{if(!this.sendNewPolls)return;const n=this.myIFrame.doc.createElement("script");n.type="text/javascript",n.async=!0,n.src=e,n.onload=n.onreadystatechange=function(){const e=n.readyState;e&&"loaded"!==e&&"complete"!==e||(n.onload=n.onreadystatechange=null,n.parentNode&&n.parentNode.removeChild(n),t());},n.onerror=()=>{log("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close();},this.myIFrame.doc.body.appendChild(n);}catch(e){}}),Math.floor(1));}}let P=null;"undefined"!=typeof MozWebSocket?P=MozWebSocket:"undefined"!=typeof WebSocket&&(P=WebSocket);class WebSocketConnection{constructor(e,t,n,r,i,o,s){this.connId=e,this.applicationId=n,this.appCheckToken=r,this.authToken=i,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=logWrapper(this.connId),this.stats_=statsManagerGetCollection(t),this.connURL=WebSocketConnection.connectionURL_(t,o,s,r,n),this.nodeAdmin=t.nodeAdmin;}static connectionURL_(e,t,n,r,i){const o={v:"5"};return "undefined"!=typeof location&&location.hostname&&T.test(location.hostname)&&(o.r="f"),t&&(o.s=t),n&&(o.ls=n),r&&(o.ac=r),i&&(o.p=i),repoInfoConnectionURL(e,"websocket",o)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,p.set("previous_websocket_failure",!0);try{let e;isNodeSdk(),this.mySock=new P(this.connURL,[],e);}catch(e){this.log_("Error instantiating WebSocket.");const t=e.message||e.data;return t&&this.log_(t),void this.onClosed_()}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0;},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_();},this.mySock.onmessage=e=>{this.handleIncomingFrame(e);},this.mySock.onerror=e=>{this.log_("WebSocket error.  Closing connection.");const t=e.message||e.data;t&&this.log_(t),this.onClosed_();};}start(){}static forceDisallow(){WebSocketConnection.forceDisallow_=!0;}static isAvailable(){let e=!1;if("undefined"!=typeof navigator&&navigator.userAgent){const t=/Android ([0-9]{0,}\.[0-9]{0,})/,n=navigator.userAgent.match(t);n&&n.length>1&&parseFloat(n[1])<4.4&&(e=!0);}return !e&&null!==P&&!WebSocketConnection.forceDisallow_}static previouslyFailed(){return p.isInMemoryStorage||!0===p.get("previous_websocket_failure")}markConnectionHealthy(){p.remove("previous_websocket_failure");}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const e=this.frames.join("");this.frames=null;const t=jsonEval(e);this.onMessage(t);}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[];}extractFrameCount_(e){if(assert(null===this.frames,"We already have a frame buffer"),e.length<=6){const t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(null===this.mySock)return;const t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),null!==this.frames)this.appendFrame_(t);else {const e=this.extractFrameCount_(t);null!==e&&this.appendFrame_(e);}}send(e){this.resetKeepAlive();const t=stringify(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const n=splitStringBySize(t,16384);n.length>1&&this.sendString_(String(n.length));for(let e=0;e<n.length;e++)this.sendString_(n[e]);}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null);}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null));}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_());}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval((()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive();}),Math.floor(45e3));}sendString_(e){try{this.mySock.send(e);}catch(e){this.log_("Exception thrown from WebSocket.send():",e.message||e.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0);}}}WebSocketConnection.responsesRequiredToBeHealthy=2,WebSocketConnection.healthyTimeout=3e4;class TransportManager{constructor(e){this.initTransports_(e);}static get ALL_TRANSPORTS(){return [BrowserPollConnection,WebSocketConnection]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}initTransports_(e){const t=WebSocketConnection&&WebSocketConnection.isAvailable();let n=t&&!WebSocketConnection.previouslyFailed();if(e.webSocketOnly&&(t||warn("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),n=!0),n)this.transports_=[WebSocketConnection];else {const e=this.transports_=[];for(const t of TransportManager.ALL_TRANSPORTS)t&&t.isAvailable()&&e.push(t);TransportManager.globalTransportInitialized_=!0;}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}TransportManager.globalTransportInitialized_=!1;class Connection{constructor(e,t,n,r,i,o,s,a,l,h){this.id=e,this.repoInfo_=t,this.applicationId_=n,this.appCheckToken_=r,this.authToken_=i,this.onMessage_=o,this.onReady_=s,this.onDisconnect_=a,this.onKill_=l,this.lastSessionId=h,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=logWrapper("c:"+this.id+":"),this.transportManager_=new TransportManager(t),this.log_("Connection created"),this.start_();}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.conn_),n=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout((()=>{this.conn_&&this.conn_.open(t,n);}),Math.floor(0));const r=e.healthyTimeout||0;r>0&&(this.healthyTimeout_=setTimeoutNonBlocking((()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>102400?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>10240?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()));}),Math.floor(r)));}nextTransportId_(){return "c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection");}}connReceiver_(e){return t=>{2!==this.state_&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"));}}sendRequest(e){const t={t:"d",d:e};this.sendData_(t);}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null);}onSecondaryControl_(e){if("t"in e){const t=e.t;"a"===t?this.upgradeIfSecondaryHealthy_():"r"===t?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),this.tx_!==this.secondaryConn_&&this.rx_!==this.secondaryConn_||this.close()):"o"===t&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_());}}onSecondaryMessageReceived_(e){const t=requireKey("t",e),n=requireKey("d",e);if("c"===t)this.onSecondaryControl_(n);else {if("d"!==t)throw new Error("Unknown protocol layer: "+t);this.pendingDataMessages.push(n);}}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:"p",d:{}}}));}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:"a",d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:"n",d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection();}onPrimaryMessageReceived_(e){const t=requireKey("t",e),n=requireKey("d",e);"c"===t?this.onControl_(n):"d"===t&&this.onDataMessage_(n);}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e);}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()));}onControl_(e){const t=requireKey("t",e);if("d"in e){const n=e.d;if("h"===t){const e=Object.assign({},n);this.repoInfo_.isUsingEmulator&&(e.h=this.repoInfo_.host),this.onHandshake_(e);}else if("n"===t){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let e=0;e<this.pendingDataMessages.length;++e)this.onDataMessage_(this.pendingDataMessages[e]);this.pendingDataMessages=[],this.tryCleanupConnection();}else "s"===t?this.onConnectionShutdown_(n):"r"===t?this.onReset_(n):"e"===t?error("Server Error: "+n):"o"===t?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):error("Unknown control packet command: "+t);}}onHandshake_(e){const t=e.ts,n=e.v,r=e.h;this.sessionId=e.s,this.repoInfo_.host=r,0===this.state_&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),"5"!==n&&warn("Protocol version mismatch detected"),this.tryStartUpgrade_());}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e);}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.secondaryConn_),n=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,n),setTimeoutNonBlocking((()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close());}),Math.floor(6e4));}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,1===this.state_?this.close():(this.closeConnections_(),this.start_());}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),0===this.primaryResponsesRequired_?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):setTimeoutNonBlocking((()=>{this.sendPingOnPrimaryIfNecessary_();}),Math.floor(5e3));}sendPingOnPrimaryIfNecessary_(){this.isHealthy_||1!==this.state_||(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:"p",d:{}}}));}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,this.tx_!==e&&this.rx_!==e||this.close();}onConnectionLost_(e){this.conn_=null,e||0!==this.state_?1===this.state_&&this.log_("Realtime connection lost."):(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(p.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)),this.close();}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close();}sendData_(e){if(1!==this.state_)throw "Connection is not connected";this.tx_.send(e);}close(){2!==this.state_&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null));}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null);}}class ServerActions{put(e,t,n,r){}merge(e,t,n,r){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,n){}onDisconnectMerge(e,t,n){}onDisconnectCancel(e,t){}reportStats(e){}}class EventEmitter{constructor(e){this.allowedEvents_=e,this.listeners_={},assert(Array.isArray(e)&&e.length>0,"Requires a non-empty array");}trigger(e,...t){if(Array.isArray(this.listeners_[e])){const n=[...this.listeners_[e]];for(let e=0;e<n.length;e++)n[e].callback.apply(n[e].context,t);}}on(e,t,n){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:n});const r=this.getInitialEvent(e);r&&t.apply(n,r);}off(e,t,n){this.validateEventType_(e);const r=this.listeners_[e]||[];for(let e=0;e<r.length;e++)if(r[e].callback===t&&(!n||n===r[e].context))return void r.splice(e,1)}validateEventType_(e){assert(this.allowedEvents_.find((t=>t===e)),"Unknown event: "+e);}}class OnlineMonitor extends EventEmitter{constructor(){super(["online"]),this.online_=!0,"undefined"==typeof window||void 0===window.addEventListener||isMobileCordova()||(window.addEventListener("online",(()=>{this.online_||(this.online_=!0,this.trigger("online",!0));}),!1),window.addEventListener("offline",(()=>{this.online_&&(this.online_=!1,this.trigger("online",!1));}),!1));}static getInstance(){return new OnlineMonitor}getInitialEvent(e){return assert("online"===e,"Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}class Path{constructor(e,t){if(void 0===t){this.pieces_=e.split("/");let t=0;for(let e=0;e<this.pieces_.length;e++)this.pieces_[e].length>0&&(this.pieces_[t]=this.pieces_[e],t++);this.pieces_.length=t,this.pieceNum_=0;}else this.pieces_=e,this.pieceNum_=t;}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)""!==this.pieces_[t]&&(e+="/"+this.pieces_[t]);return e||"/"}}function newEmptyPath(){return new Path("")}function pathGetFront(e){return e.pieceNum_>=e.pieces_.length?null:e.pieces_[e.pieceNum_]}function pathGetLength(e){return e.pieces_.length-e.pieceNum_}function pathPopFront(e){let t=e.pieceNum_;return t<e.pieces_.length&&t++,new Path(e.pieces_,t)}function pathGetBack(e){return e.pieceNum_<e.pieces_.length?e.pieces_[e.pieces_.length-1]:null}function pathSlice(e,t=0){return e.pieces_.slice(e.pieceNum_+t)}function pathParent(e){if(e.pieceNum_>=e.pieces_.length)return null;const t=[];for(let n=e.pieceNum_;n<e.pieces_.length-1;n++)t.push(e.pieces_[n]);return new Path(t,0)}function pathChild(e,t){const n=[];for(let t=e.pieceNum_;t<e.pieces_.length;t++)n.push(e.pieces_[t]);if(t instanceof Path)for(let e=t.pieceNum_;e<t.pieces_.length;e++)n.push(t.pieces_[e]);else {const e=t.split("/");for(let t=0;t<e.length;t++)e[t].length>0&&n.push(e[t]);}return new Path(n,0)}function pathIsEmpty(e){return e.pieceNum_>=e.pieces_.length}function newRelativePath(e,t){const n=pathGetFront(e),r=pathGetFront(t);if(null===n)return t;if(n===r)return newRelativePath(pathPopFront(e),pathPopFront(t));throw new Error("INTERNAL ERROR: innerPath ("+t+") is not within outerPath ("+e+")")}function pathCompare(e,t){const n=pathSlice(e,0),r=pathSlice(t,0);for(let e=0;e<n.length&&e<r.length;e++){const t=nameCompare(n[e],r[e]);if(0!==t)return t}return n.length===r.length?0:n.length<r.length?-1:1}function pathEquals(e,t){if(pathGetLength(e)!==pathGetLength(t))return !1;for(let n=e.pieceNum_,r=t.pieceNum_;n<=e.pieces_.length;n++,r++)if(e.pieces_[n]!==t.pieces_[r])return !1;return !0}function pathContains(e,t){let n=e.pieceNum_,r=t.pieceNum_;if(pathGetLength(e)>pathGetLength(t))return !1;for(;n<e.pieces_.length;){if(e.pieces_[n]!==t.pieces_[r])return !1;++n,++r;}return !0}class ValidationPath{constructor(e,t){this.errorPrefix_=t,this.parts_=pathSlice(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let e=0;e<this.parts_.length;e++)this.byteLength_+=stringLength(this.parts_[e]);validationPathCheckValid(this);}}function validationPathCheckValid(e){if(e.byteLength_>768)throw new Error(e.errorPrefix_+"has a key path longer than 768 bytes ("+e.byteLength_+").");if(e.parts_.length>32)throw new Error(e.errorPrefix_+"path specified exceeds the maximum depth that can be written (32) or object contains a cycle "+validationPathToErrorString(e))}function validationPathToErrorString(e){return 0===e.parts_.length?"":"in property '"+e.parts_.join(".")+"'"}class VisibilityMonitor extends EventEmitter{constructor(){let e,t;super(["visible"]),"undefined"!=typeof document&&void 0!==document.addEventListener&&(void 0!==document.hidden?(t="visibilitychange",e="hidden"):void 0!==document.mozHidden?(t="mozvisibilitychange",e="mozHidden"):void 0!==document.msHidden?(t="msvisibilitychange",e="msHidden"):void 0!==document.webkitHidden&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,(()=>{const t=!document[e];t!==this.visible_&&(this.visible_=t,this.trigger("visible",t));}),!1);}static getInstance(){return new VisibilityMonitor}getInitialEvent(e){return assert("visible"===e,"Unknown event type: "+e),[this.visible_]}}class PersistentConnection extends ServerActions{constructor(e,t,n,r,i,o,s,a){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=n,this.onConnectStatus_=r,this.onServerInfoUpdate_=i,this.authTokenProvider_=o,this.appCheckTokenProvider_=s,this.authOverride_=a,this.id=PersistentConnection.nextPersistentConnectionId_++,this.log_=logWrapper("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=1e3,this.maxReconnectDelay_=3e5,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,a&&!isNodeSdk())throw new Error("Auth override specified in options, but not supported on non Node.js platforms");VisibilityMonitor.getInstance().on("visible",this.onVisible_,this),-1===e.host.indexOf("fblocal")&&OnlineMonitor.getInstance().on("online",this.onOnline_,this);}sendRequest(e,t,n){const r=++this.requestNumber_,i={r:r,a:e,b:t};this.log_(stringify(i)),assert(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(i),n&&(this.requestCBHash_[r]=n);}get(e){this.initConnection_();const t=new Deferred,n={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:e=>{const n=e.d;"ok"===e.s?t.resolve(n):t.reject(n);}};this.outstandingGets_.push(n),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),t.promise}listen(e,t,n,r){this.initConnection_();const i=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+i),this.listens.has(o)||this.listens.set(o,new Map),assert(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),assert(!this.listens.get(o).has(i),"listen() called twice for same path/queryId.");const s={onComplete:r,hashFn:t,query:e,tag:n};this.listens.get(o).set(i,s),this.connected_&&this.sendListen_(s);}sendGet_(e){const t=this.outstandingGets_[e];this.sendRequest("g",t.request,(n=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,0===this.outstandingGetCount_&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(n);}));}sendListen_(e){const t=e.query,n=t._path.toString(),r=t._queryIdentifier;this.log_("Listen on "+n+" for "+r);const i={p:n};e.tag&&(i.q=t._queryObject,i.t=e.tag),i.h=e.hashFn(),this.sendRequest("q",i,(i=>{const o=i.d,s=i.s;PersistentConnection.warnOnListenWarnings_(o,t);(this.listens.get(n)&&this.listens.get(n).get(r))===e&&(this.log_("listen response",i),"ok"!==s&&this.removeListen_(n,r),e.onComplete&&e.onComplete(s,o));}));}static warnOnListenWarnings_(e,t){if(e&&"object"==typeof e&&contains(e,"w")){const n=safeGet(e,"w");if(Array.isArray(n)&&~n.indexOf("no_index")){const e='".indexOn": "'+t._queryParams.getIndex().toString()+'"',n=t._path.toString();warn(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${e} at ${n} to your security rules for better performance.`);}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},(()=>{})),this.reduceReconnectDelayIfAdminCredential_(e);}reduceReconnectDelayIfAdminCredential_(e){(e&&40===e.length||function(e){const t=decode(e).claims;return "object"==typeof t&&!0===t.admin}(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=3e4);}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},(()=>{}));}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,t=function(e){const t=decode(e).claims;return !!t&&"object"==typeof t&&t.hasOwnProperty("iat")}(e)?"auth":"gauth",n={cred:e};null===this.authOverride_?n.noauth=!0:"object"==typeof this.authOverride_&&(n.authvar=this.authOverride_),this.sendRequest(t,n,(t=>{const n=t.s,r=t.d||"error";this.authToken_===e&&("ok"===n?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(n,r));}));}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},(e=>{const t=e.s,n=e.d||"error";"ok"===t?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,n);}));}unlisten(e,t){const n=e._path.toString(),r=e._queryIdentifier;this.log_("Unlisten called for "+n+" "+r),assert(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query");this.removeListen_(n,r)&&this.connected_&&this.sendUnlisten_(n,r,e._queryObject,t);}sendUnlisten_(e,t,n,r){this.log_("Unlisten on "+e+" for "+t);const i={p:e};r&&(i.q=n,i.t=r),this.sendRequest("n",i);}onDisconnectPut(e,t,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:n});}onDisconnectMerge(e,t,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:n});}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t});}sendOnDisconnect_(e,t,n,r){const i={p:t,d:n};this.log_("onDisconnect "+e,i),this.sendRequest(e,i,(e=>{r&&setTimeout((()=>{r(e.s,e.d);}),Math.floor(0));}));}put(e,t,n,r){this.putInternal("p",e,t,n,r);}merge(e,t,n,r){this.putInternal("m",e,t,n,r);}putInternal(e,t,n,r,i){this.initConnection_();const o={p:t,d:n};void 0!==i&&(o.h=i),this.outstandingPuts_.push({action:e,request:o,onComplete:r}),this.outstandingPutCount_++;const s=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(s):this.log_("Buffering put: "+t);}sendPut_(e){const t=this.outstandingPuts_[e].action,n=this.outstandingPuts_[e].request,r=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,n,(n=>{this.log_(t+" response",n),delete this.outstandingPuts_[e],this.outstandingPutCount_--,0===this.outstandingPutCount_&&(this.outstandingPuts_=[]),r&&r(n.s,n.d);}));}reportStats(e){if(this.connected_){const t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,(e=>{if("ok"!==e.s){const t=e.d;this.log_("reportStats","Error sending stats: "+t);}}));}}onDataMessage_(e){if("r"in e){this.log_("from server: "+stringify(e));const t=e.r,n=this.requestCBHash_[t];n&&(delete this.requestCBHash_[t],n(e.b));}else {if("error"in e)throw "A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b);}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),"d"===e?this.onDataUpdate_(t.p,t.d,!1,t.t):"m"===e?this.onDataUpdate_(t.p,t.d,!0,t.t):"c"===e?this.onListenRevoked_(t.p,t.q):"ac"===e?this.onAuthRevoked_(t.s,t.d):"apc"===e?this.onAppCheckRevoked_(t.s,t.d):"sd"===e?this.onSecurityDebugPacket_(t):error("Unrecognized action received from server: "+stringify(e)+"\nAre you using the latest client?");}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=(new Date).getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0);}scheduleConnect_(e){assert(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout((()=>{this.establishConnectionTimer_=null,this.establishConnection_();}),Math.floor(e));}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0);}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=1e3,this.realtime_||this.scheduleConnect_(0)),this.visible_=e;}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=1e3,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close());}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){if(this.visible_){if(this.lastConnectionEstablishedTime_){(new Date).getTime()-this.lastConnectionEstablishedTime_>3e4&&(this.reconnectDelay_=1e3),this.lastConnectionEstablishedTime_=null;}}else this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=(new Date).getTime();const e=(new Date).getTime()-this.lastConnectionAttemptTime_;let t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,1.3*this.reconnectDelay_);}this.onConnectStatus_(!1);}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=(new Date).getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),n=this.onRealtimeDisconnect_.bind(this),r=this.id+":"+PersistentConnection.nextConnectionId_++,i=this.lastSessionId;let o=!1,s=null;const closeFn=function(){s?s.close():(o=!0,n());},sendRequestFn=function(e){assert(s,"sendRequest call when we're not connected not allowed."),s.sendRequest(e);};this.realtime_={close:closeFn,sendRequest:sendRequestFn};const a=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[l,h]=await Promise.all([this.authTokenProvider_.getToken(a),this.appCheckTokenProvider_.getToken(a)]);o?log("getToken() completed but was canceled"):(log("getToken() completed. Creating connection."),this.authToken_=l&&l.accessToken,this.appCheckToken_=h&&h.token,s=new Connection(r,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,n,(e=>{warn(e+" ("+this.repoInfo_.toString()+")"),this.interrupt("server_kill");}),i));}catch(e){this.log_("Failed to get token: "+e),o||(this.repoInfo_.nodeAdmin&&warn(e),closeFn());}}}interrupt(e){log("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_());}resume(e){log("Resuming connection for reason: "+e),delete this.interruptReasons_[e],isEmpty(this.interruptReasons_)&&(this.reconnectDelay_=1e3,this.realtime_||this.scheduleConnect_(0));}handleTimestamp_(e){const t=e-(new Date).getTime();this.onServerInfoUpdate_({serverTimeOffset:t});}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--);}0===this.outstandingPutCount_&&(this.outstandingPuts_=[]);}onListenRevoked_(e,t){let n;n=t?t.map((e=>ObjectToUniqueKey(e))).join("$"):"default";const r=this.removeListen_(e,n);r&&r.onComplete&&r.onComplete("permission_denied");}removeListen_(e,t){const n=new Path(e).toString();let r;if(this.listens.has(n)){const e=this.listens.get(n);r=e.get(t),e.delete(t),0===e.size&&this.listens.delete(n);}else r=void 0;return r}onAuthRevoked_(e,t){log("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),"invalid_token"!==e&&"permission_denied"!==e||(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=3&&(this.reconnectDelay_=3e4,this.authTokenProvider_.notifyForInvalidToken()));}onAppCheckRevoked_(e,t){log("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,"invalid_token"!==e&&"permission_denied"!==e||(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=3&&this.appCheckTokenProvider_.notifyForInvalidToken());}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace("\n","\nFIREBASE: "));}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete);}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e);}sendConnectStats_(){const e={};e["sdk.js."+u.replace(/\./g,"-")]=1,isMobileCordova()?e["framework.cordova"]=1:function isReactNative(){return "object"==typeof navigator&&"ReactNative"===navigator.product}()&&(e["framework.reactnative"]=1),this.reportStats(e);}shouldReconnect_(){const e=OnlineMonitor.getInstance().currentlyOnline();return isEmpty(this.interruptReasons_)&&e}}PersistentConnection.nextPersistentConnectionId_=0,PersistentConnection.nextConnectionId_=0;class NamedNode{constructor(e,t){this.name=e,this.node=t;}static Wrap(e,t){return new NamedNode(e,t)}}class Index{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){const n=new NamedNode(v,e),r=new NamedNode(v,t);return 0!==this.compare(n,r)}minPost(){return NamedNode.MIN}}let I;class KeyIndex extends Index{static get __EMPTY_NODE(){return I}static set __EMPTY_NODE(e){I=e;}compare(e,t){return nameCompare(e.name,t.name)}isDefinedOn(e){throw assertionError("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return !1}minPost(){return NamedNode.MIN}maxPost(){return new NamedNode(C,I)}makePost(e,t){return assert("string"==typeof e,"KeyIndex indexValue must always be a string."),new NamedNode(e,I)}toString(){return ".key"}}const b=new KeyIndex;class SortedMapIterator{constructor(e,t,n,r,i=null){this.isReverse_=r,this.resultGenerator_=i,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=t?n(e.key,t):1,r&&(o*=-1),o<0)e=this.isReverse_?e.left:e.right;else {if(0===o){this.nodeStack_.push(e);break}this.nodeStack_.push(e),e=this.isReverse_?e.right:e.left;}}getNext(){if(0===this.nodeStack_.length)return null;let e,t=this.nodeStack_.pop();if(e=this.resultGenerator_?this.resultGenerator_(t.key,t.value):{key:t.key,value:t.value},this.isReverse_)for(t=t.left;!t.isEmpty();)this.nodeStack_.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack_.push(t),t=t.left;return e}hasNext(){return this.nodeStack_.length>0}peek(){if(0===this.nodeStack_.length)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class LLRBNode{constructor(e,t,n,r,i){this.key=e,this.value=t,this.color=null!=n?n:LLRBNode.RED,this.left=null!=r?r:SortedMap.EMPTY_NODE,this.right=null!=i?i:SortedMap.EMPTY_NODE;}copy(e,t,n,r,i){return new LLRBNode(null!=e?e:this.key,null!=t?t:this.value,null!=n?n:this.color,null!=r?r:this.left,null!=i?i:this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return !1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let r=this;const i=n(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,n),null):0===i?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,n)),r.fixUp_()}removeMin_(){if(this.left.isEmpty())return SortedMap.EMPTY_NODE;let e=this;return e.left.isRed_()||e.left.left.isRed_()||(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let n,r;if(n=this,t(e,n.key)<0)n.left.isEmpty()||n.left.isRed_()||n.left.left.isRed_()||(n=n.moveRedLeft_()),n=n.copy(null,null,null,n.left.remove(e,t),null);else {if(n.left.isRed_()&&(n=n.rotateRight_()),n.right.isEmpty()||n.right.isRed_()||n.right.left.isRed_()||(n=n.moveRedRight_()),0===t(e,n.key)){if(n.right.isEmpty())return SortedMap.EMPTY_NODE;r=n.right.min_(),n=n.copy(r.key,r.value,null,null,n.right.removeMin_());}n=n.copy(null,null,null,null,n.right.remove(e,t));}return n.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,LLRBNode.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,LLRBNode.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}LLRBNode.RED=!0,LLRBNode.BLACK=!1;class SortedMap{constructor(e,t=SortedMap.EMPTY_NODE){this.comparator_=e,this.root_=t;}insert(e,t){return new SortedMap(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,LLRBNode.BLACK,null,null))}remove(e){return new SortedMap(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,LLRBNode.BLACK,null,null))}get(e){let t,n=this.root_;for(;!n.isEmpty();){if(t=this.comparator_(e,n.key),0===t)return n.value;t<0?n=n.left:t>0&&(n=n.right);}return null}getPredecessorKey(e){let t,n=this.root_,r=null;for(;!n.isEmpty();){if(t=this.comparator_(e,n.key),0===t){if(n.left.isEmpty())return r?r.key:null;for(n=n.left;!n.right.isEmpty();)n=n.right;return n.key}t<0?n=n.left:t>0&&(r=n,n=n.right);}throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new SortedMapIterator(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new SortedMapIterator(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new SortedMapIterator(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new SortedMapIterator(this.root_,null,this.comparator_,!0,e)}}function NAME_ONLY_COMPARATOR(e,t){return nameCompare(e.name,t.name)}function NAME_COMPARATOR(e,t){return nameCompare(e,t)}let N;SortedMap.EMPTY_NODE=new class LLRBEmptyNode{copy(e,t,n,r,i){return this}insert(e,t,n){return new LLRBNode(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return !0}inorderTraversal(e){return !1}reverseTraversal(e){return !1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return !1}};const priorityHashText=function(e){return "number"==typeof e?"number:"+doubleToIEEE754String(e):"string:"+e},validatePriorityNode=function(e){if(e.isLeafNode()){const t=e.val();assert("string"==typeof t||"number"==typeof t||"object"==typeof t&&contains(t,".sv"),"Priority must be a string or number.");}else assert(e===N||e.isEmpty(),"priority of unexpected type.");assert(e===N||e.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.");};let R,k,A;class LeafNode{constructor(e,t=LeafNode.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,assert(void 0!==this.value_&&null!==this.value_,"LeafNode shouldn't be created with null/undefined value."),validatePriorityNode(this.priorityNode_);}static set __childrenNodeConstructor(e){R=e;}static get __childrenNodeConstructor(){return R}isLeafNode(){return !0}getPriority(){return this.priorityNode_}updatePriority(e){return new LeafNode(this.value_,e)}getImmediateChild(e){return ".priority"===e?this.priorityNode_:LeafNode.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return pathIsEmpty(e)?this:".priority"===pathGetFront(e)?this.priorityNode_:LeafNode.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return !1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return ".priority"===e?this.updatePriority(t):t.isEmpty()&&".priority"!==e?this:LeafNode.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){const n=pathGetFront(e);return null===n?t:t.isEmpty()&&".priority"!==n?this:(assert(".priority"!==n||1===pathGetLength(e),".priority must be the last token in a path"),this.updateImmediateChild(n,LeafNode.__childrenNodeConstructor.EMPTY_NODE.updateChild(pathPopFront(e),t)))}isEmpty(){return !1}numChildren(){return 0}forEachChild(e,t){return !1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(null===this.lazyHash_){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+priorityHashText(this.priorityNode_.val())+":");const t=typeof this.value_;e+=t+":",e+="number"===t?doubleToIEEE754String(this.value_):this.value_,this.lazyHash_=sha1(e);}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===LeafNode.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof LeafNode.__childrenNodeConstructor?-1:(assert(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const t=typeof e.value_,n=typeof this.value_,r=LeafNode.VALUE_TYPE_ORDER.indexOf(t),i=LeafNode.VALUE_TYPE_ORDER.indexOf(n);return assert(r>=0,"Unknown leaf type: "+t),assert(i>=0,"Unknown leaf type: "+n),r===i?"object"===n?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:i-r}withIndex(){return this}isIndexed(){return !0}equals(e){if(e===this)return !0;if(e.isLeafNode()){const t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}return !1}}LeafNode.VALUE_TYPE_ORDER=["object","boolean","number","string"];const x=new class PriorityIndex extends Index{compare(e,t){const n=e.node.getPriority(),r=t.node.getPriority(),i=n.compareTo(r);return 0===i?nameCompare(e.name,t.name):i}isDefinedOn(e){return !e.getPriority().isEmpty()}indexedValueChanged(e,t){return !e.getPriority().equals(t.getPriority())}minPost(){return NamedNode.MIN}maxPost(){return new NamedNode(C,new LeafNode("[PRIORITY-POST]",A))}makePost(e,t){const n=k(e);return new NamedNode(t,new LeafNode("[PRIORITY-POST]",n))}toString(){return ".priority"}},F=Math.log(2);class Base12Num{constructor(e){var t;this.count=(t=e+1,parseInt(Math.log(t)/F,10)),this.current_=this.count-1;const n=(r=this.count,parseInt(Array(r+1).join("1"),2));var r;this.bits_=e+1&n;}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const buildChildSet=function(e,t,n,r){e.sort(t);const buildBalancedTree=function(t,r){const i=r-t;let o,s;if(0===i)return null;if(1===i)return o=e[t],s=n?n(o):o,new LLRBNode(s,o.node,LLRBNode.BLACK,null,null);{const a=parseInt(i/2,10)+t,l=buildBalancedTree(t,a),h=buildBalancedTree(a+1,r);return o=e[a],s=n?n(o):o,new LLRBNode(s,o.node,LLRBNode.BLACK,l,h)}},i=function(t){let r=null,i=null,o=e.length;const buildPennant=function(t,r){const i=o-t,s=o;o-=t;const a=buildBalancedTree(i+1,s),l=e[i],h=n?n(l):l;attachPennant(new LLRBNode(h,l.node,r,null,a));},attachPennant=function(e){r?(r.left=e,r=e):(i=e,r=e);};for(let e=0;e<t.count;++e){const n=t.nextBitIsOne(),r=Math.pow(2,t.count-(e+1));n?buildPennant(r,LLRBNode.BLACK):(buildPennant(r,LLRBNode.BLACK),buildPennant(r,LLRBNode.RED));}return i}(new Base12Num(e.length));return new SortedMap(r||t,i)};let O;const D={};class IndexMap{constructor(e,t){this.indexes_=e,this.indexSet_=t;}static get Default(){return assert(D&&x,"ChildrenNode.ts has not been loaded"),O=O||new IndexMap({".priority":D},{".priority":x}),O}get(e){const t=safeGet(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof SortedMap?t:null}hasIndex(e){return contains(this.indexSet_,e.toString())}addIndex(e,t){assert(e!==b,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const n=[];let r=!1;const i=t.getIterator(NamedNode.Wrap);let o,s=i.getNext();for(;s;)r=r||e.isDefinedOn(s.node),n.push(s),s=i.getNext();o=r?buildChildSet(n,e.getCompare()):D;const a=e.toString(),l=Object.assign({},this.indexSet_);l[a]=e;const h=Object.assign({},this.indexes_);return h[a]=o,new IndexMap(h,l)}addToIndexes(e,t){const n=map(this.indexes_,((n,r)=>{const i=safeGet(this.indexSet_,r);if(assert(i,"Missing index implementation for "+r),n===D){if(i.isDefinedOn(e.node)){const n=[],r=t.getIterator(NamedNode.Wrap);let o=r.getNext();for(;o;)o.name!==e.name&&n.push(o),o=r.getNext();return n.push(e),buildChildSet(n,i.getCompare())}return D}{const r=t.get(e.name);let i=n;return r&&(i=i.remove(new NamedNode(e.name,r))),i.insert(e,e.node)}}));return new IndexMap(n,this.indexSet_)}removeFromIndexes(e,t){const n=map(this.indexes_,(n=>{if(n===D)return n;{const r=t.get(e.name);return r?n.remove(new NamedNode(e.name,r)):n}}));return new IndexMap(n,this.indexSet_)}}let L;class ChildrenNode{constructor(e,t,n){this.children_=e,this.priorityNode_=t,this.indexMap_=n,this.lazyHash_=null,this.priorityNode_&&validatePriorityNode(this.priorityNode_),this.children_.isEmpty()&&assert(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority");}static get EMPTY_NODE(){return L||(L=new ChildrenNode(new SortedMap(NAME_COMPARATOR),null,IndexMap.Default))}isLeafNode(){return !1}getPriority(){return this.priorityNode_||L}updatePriority(e){return this.children_.isEmpty()?this:new ChildrenNode(this.children_,e,this.indexMap_)}getImmediateChild(e){if(".priority"===e)return this.getPriority();{const t=this.children_.get(e);return null===t?L:t}}getChild(e){const t=pathGetFront(e);return null===t?this:this.getImmediateChild(t).getChild(pathPopFront(e))}hasChild(e){return null!==this.children_.get(e)}updateImmediateChild(e,t){if(assert(t,"We should always be passing snapshot nodes"),".priority"===e)return this.updatePriority(t);{const n=new NamedNode(e,t);let r,i;t.isEmpty()?(r=this.children_.remove(e),i=this.indexMap_.removeFromIndexes(n,this.children_)):(r=this.children_.insert(e,t),i=this.indexMap_.addToIndexes(n,this.children_));const o=r.isEmpty()?L:this.priorityNode_;return new ChildrenNode(r,o,i)}}updateChild(e,t){const n=pathGetFront(e);if(null===n)return t;{assert(".priority"!==pathGetFront(e)||1===pathGetLength(e),".priority must be the last token in a path");const r=this.getImmediateChild(n).updateChild(pathPopFront(e),t);return this.updateImmediateChild(n,r)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const t={};let n=0,r=0,i=!0;if(this.forEachChild(x,((o,s)=>{t[o]=s.val(e),n++,i&&ChildrenNode.INTEGER_REGEXP_.test(o)?r=Math.max(r,Number(o)):i=!1;})),!e&&i&&r<2*n){const e=[];for(const n in t)e[n]=t[n];return e}return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(null===this.lazyHash_){let e="";this.getPriority().isEmpty()||(e+="priority:"+priorityHashText(this.getPriority().val())+":"),this.forEachChild(x,((t,n)=>{const r=n.hash();""!==r&&(e+=":"+t+":"+r);})),this.lazyHash_=""===e?"":sha1(e);}return this.lazyHash_}getPredecessorChildName(e,t,n){const r=this.resolveIndex_(n);if(r){const n=r.getPredecessorKey(new NamedNode(e,t));return n?n.name:null}return this.children_.getPredecessorKey(e)}getFirstChildName(e){const t=this.resolveIndex_(e);if(t){const e=t.minKey();return e&&e.name}return this.children_.minKey()}getFirstChild(e){const t=this.getFirstChildName(e);return t?new NamedNode(t,this.children_.get(t)):null}getLastChildName(e){const t=this.resolveIndex_(e);if(t){const e=t.maxKey();return e&&e.name}return this.children_.maxKey()}getLastChild(e){const t=this.getLastChildName(e);return t?new NamedNode(t,this.children_.get(t)):null}forEachChild(e,t){const n=this.resolveIndex_(e);return n?n.inorderTraversal((e=>t(e.name,e.node))):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){const n=this.resolveIndex_(t);if(n)return n.getIteratorFrom(e,(e=>e));{const n=this.children_.getIteratorFrom(e.name,NamedNode.Wrap);let r=n.peek();for(;null!=r&&t.compare(r,e)<0;)n.getNext(),r=n.peek();return n}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){const n=this.resolveIndex_(t);if(n)return n.getReverseIteratorFrom(e,(e=>e));{const n=this.children_.getReverseIteratorFrom(e.name,NamedNode.Wrap);let r=n.peek();for(;null!=r&&t.compare(r,e)>0;)n.getNext(),r=n.peek();return n}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===M?-1:0}withIndex(e){if(e===b||this.indexMap_.hasIndex(e))return this;{const t=this.indexMap_.addIndex(e,this.children_);return new ChildrenNode(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===b||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return !0;if(e.isLeafNode())return !1;{const t=e;if(this.getPriority().equals(t.getPriority())){if(this.children_.count()===t.children_.count()){const e=this.getIterator(x),n=t.getIterator(x);let r=e.getNext(),i=n.getNext();for(;r&&i;){if(r.name!==i.name||!r.node.equals(i.node))return !1;r=e.getNext(),i=n.getNext();}return null===r&&null===i}return !1}return !1}}resolveIndex_(e){return e===b?null:this.indexMap_.get(e.toString())}}ChildrenNode.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;const M=new class MaxNode extends ChildrenNode{constructor(){super(new SortedMap(NAME_COMPARATOR),ChildrenNode.EMPTY_NODE,IndexMap.Default);}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return ChildrenNode.EMPTY_NODE}isEmpty(){return !1}};Object.defineProperties(NamedNode,{MIN:{value:new NamedNode(v,ChildrenNode.EMPTY_NODE)},MAX:{value:new NamedNode(C,M)}}),KeyIndex.__EMPTY_NODE=ChildrenNode.EMPTY_NODE,LeafNode.__childrenNodeConstructor=ChildrenNode,function setMaxNode$1(e){N=e;}(M),function setMaxNode(e){A=e;}(M);function nodeFromJSON(e,t=null){if(null===e)return ChildrenNode.EMPTY_NODE;if("object"==typeof e&&".priority"in e&&(t=e[".priority"]),assert(null===t||"string"==typeof t||"number"==typeof t||"object"==typeof t&&".sv"in t,"Invalid priority type found: "+typeof t),"object"==typeof e&&".value"in e&&null!==e[".value"]&&(e=e[".value"]),"object"!=typeof e||".sv"in e){return new LeafNode(e,nodeFromJSON(t))}if(e instanceof Array){let n=ChildrenNode.EMPTY_NODE;return each(e,((t,r)=>{if(contains(e,t)&&"."!==t.substring(0,1)){const e=nodeFromJSON(r);!e.isLeafNode()&&e.isEmpty()||(n=n.updateImmediateChild(t,e));}})),n.updatePriority(nodeFromJSON(t))}{const n=[];let r=!1;if(each(e,((e,t)=>{if("."!==e.substring(0,1)){const i=nodeFromJSON(t);i.isEmpty()||(r=r||!i.getPriority().isEmpty(),n.push(new NamedNode(e,i)));}})),0===n.length)return ChildrenNode.EMPTY_NODE;const i=buildChildSet(n,NAME_ONLY_COMPARATOR,(e=>e.name),NAME_COMPARATOR);if(r){const e=buildChildSet(n,x.getCompare());return new ChildrenNode(i,nodeFromJSON(t),new IndexMap({".priority":e},{".priority":x}))}return new ChildrenNode(i,nodeFromJSON(t),IndexMap.Default)}}!function setNodeFromJSON(e){k=e;}(nodeFromJSON);class PathIndex extends Index{constructor(e){super(),this.indexPath_=e,assert(!pathIsEmpty(e)&&".priority"!==pathGetFront(e),"Can't create PathIndex with empty path or .priority key");}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return !e.getChild(this.indexPath_).isEmpty()}compare(e,t){const n=this.extractChild(e.node),r=this.extractChild(t.node),i=n.compareTo(r);return 0===i?nameCompare(e.name,t.name):i}makePost(e,t){const n=nodeFromJSON(e),r=ChildrenNode.EMPTY_NODE.updateChild(this.indexPath_,n);return new NamedNode(t,r)}maxPost(){const e=ChildrenNode.EMPTY_NODE.updateChild(this.indexPath_,M);return new NamedNode(C,e)}toString(){return pathSlice(this.indexPath_,0).join("/")}}const W$1=new class ValueIndex extends Index{compare(e,t){const n=e.node.compareTo(t.node);return 0===n?nameCompare(e.name,t.name):n}isDefinedOn(e){return !0}indexedValueChanged(e,t){return !e.equals(t)}minPost(){return NamedNode.MIN}maxPost(){return NamedNode.MAX}makePost(e,t){const n=nodeFromJSON(e);return new NamedNode(t,n)}toString(){return ".value"}};function changeValue(e){return {type:"value",snapshotNode:e}}function changeChildAdded(e,t){return {type:"child_added",snapshotNode:t,childName:e}}function changeChildRemoved(e,t){return {type:"child_removed",snapshotNode:t,childName:e}}function changeChildChanged(e,t,n){return {type:"child_changed",snapshotNode:t,childName:e,oldSnap:n}}class IndexedFilter{constructor(e){this.index_=e;}updateChild(e,t,n,r,i,o){assert(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const s=e.getImmediateChild(t);return s.getChild(r).equals(n.getChild(r))&&s.isEmpty()===n.isEmpty()?e:(null!=o&&(n.isEmpty()?e.hasChild(t)?o.trackChildChange(changeChildRemoved(t,s)):assert(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):s.isEmpty()?o.trackChildChange(changeChildAdded(t,n)):o.trackChildChange(changeChildChanged(t,n,s))),e.isLeafNode()&&n.isEmpty()?e:e.updateImmediateChild(t,n).withIndex(this.index_))}updateFullNode(e,t,n){return null!=n&&(e.isLeafNode()||e.forEachChild(x,((e,r)=>{t.hasChild(e)||n.trackChildChange(changeChildRemoved(e,r));})),t.isLeafNode()||t.forEachChild(x,((t,r)=>{if(e.hasChild(t)){const i=e.getImmediateChild(t);i.equals(r)||n.trackChildChange(changeChildChanged(t,r,i));}else n.trackChildChange(changeChildAdded(t,r));}))),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?ChildrenNode.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return !1}getIndexedFilter(){return this}getIndex(){return this.index_}}class RangedFilter{constructor(e){this.indexedFilter_=new IndexedFilter(e.getIndex()),this.index_=e.getIndex(),this.startPost_=RangedFilter.getStartPost_(e),this.endPost_=RangedFilter.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_;}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,n=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&n}updateChild(e,t,n,r,i,o){return this.matches(new NamedNode(t,n))||(n=ChildrenNode.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,n,r,i,o)}updateFullNode(e,t,n){t.isLeafNode()&&(t=ChildrenNode.EMPTY_NODE);let r=t.withIndex(this.index_);r=r.updatePriority(ChildrenNode.EMPTY_NODE);const i=this;return t.forEachChild(x,((e,t)=>{i.matches(new NamedNode(e,t))||(r=r.updateImmediateChild(e,ChildrenNode.EMPTY_NODE));})),this.indexedFilter_.updateFullNode(e,r,n)}updatePriority(e,t){return e}filtersNodes(){return !0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}return e.getIndex().maxPost()}}class LimitedFilter{constructor(e){this.withinDirectionalStart=e=>this.reverse_?this.withinEndPost(e):this.withinStartPost(e),this.withinDirectionalEnd=e=>this.reverse_?this.withinStartPost(e):this.withinEndPost(e),this.withinStartPost=e=>{const t=this.index_.compare(this.rangedFilter_.getStartPost(),e);return this.startIsInclusive_?t<=0:t<0},this.withinEndPost=e=>{const t=this.index_.compare(e,this.rangedFilter_.getEndPost());return this.endIsInclusive_?t<=0:t<0},this.rangedFilter_=new RangedFilter(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_;}updateChild(e,t,n,r,i,o){return this.rangedFilter_.matches(new NamedNode(t,n))||(n=ChildrenNode.EMPTY_NODE),e.getImmediateChild(t).equals(n)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,n,r,i,o):this.fullLimitUpdateChild_(e,t,n,i,o)}updateFullNode(e,t,n){let r;if(t.isLeafNode()||t.isEmpty())r=ChildrenNode.EMPTY_NODE.withIndex(this.index_);else if(2*this.limit_<t.numChildren()&&t.isIndexed(this.index_)){let e;r=ChildrenNode.EMPTY_NODE.withIndex(this.index_),e=this.reverse_?t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let n=0;for(;e.hasNext()&&n<this.limit_;){const t=e.getNext();if(this.withinDirectionalStart(t)){if(!this.withinDirectionalEnd(t))break;r=r.updateImmediateChild(t.name,t.node),n++;}}}else {let e;r=t.withIndex(this.index_),r=r.updatePriority(ChildrenNode.EMPTY_NODE),e=this.reverse_?r.getReverseIterator(this.index_):r.getIterator(this.index_);let n=0;for(;e.hasNext();){const t=e.getNext();n<this.limit_&&this.withinDirectionalStart(t)&&this.withinDirectionalEnd(t)?n++:r=r.updateImmediateChild(t.name,ChildrenNode.EMPTY_NODE);}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,r,n)}updatePriority(e,t){return e}filtersNodes(){return !0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,n,r,i){let o;if(this.reverse_){const e=this.index_.getCompare();o=(t,n)=>e(n,t);}else o=this.index_.getCompare();const s=e;assert(s.numChildren()===this.limit_,"");const a=new NamedNode(t,n),l=this.reverse_?s.getFirstChild(this.index_):s.getLastChild(this.index_),h=this.rangedFilter_.matches(a);if(s.hasChild(t)){const e=s.getImmediateChild(t);let c=r.getChildAfterChild(this.index_,l,this.reverse_);for(;null!=c&&(c.name===t||s.hasChild(c.name));)c=r.getChildAfterChild(this.index_,c,this.reverse_);const d=null==c?1:o(c,a);if(h&&!n.isEmpty()&&d>=0)return null!=i&&i.trackChildChange(changeChildChanged(t,n,e)),s.updateImmediateChild(t,n);{null!=i&&i.trackChildChange(changeChildRemoved(t,e));const n=s.updateImmediateChild(t,ChildrenNode.EMPTY_NODE);return null!=c&&this.rangedFilter_.matches(c)?(null!=i&&i.trackChildChange(changeChildAdded(c.name,c.node)),n.updateImmediateChild(c.name,c.node)):n}}return n.isEmpty()?e:h&&o(l,a)>=0?(null!=i&&(i.trackChildChange(changeChildRemoved(l.name,l.node)),i.trackChildChange(changeChildAdded(t,n))),s.updateImmediateChild(t,n).updateImmediateChild(l.name,ChildrenNode.EMPTY_NODE)):e}}class QueryParams{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=x;}hasStart(){return this.startSet_}isViewFromLeft(){return ""===this.viewFrom_?this.startSet_:"l"===this.viewFrom_}getIndexStartValue(){return assert(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return assert(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:v}hasEnd(){return this.endSet_}getIndexEndValue(){return assert(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return assert(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:C}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&""!==this.viewFrom_}getLimit(){return assert(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return !(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===x}copy(){const e=new QueryParams;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function queryParamsOrderBy(e,t){const n=e.copy();return n.index_=t,n}function queryParamsToRestQueryStringParameters(e){const t={};if(e.isDefault())return t;let n;if(e.index_===x?n="$priority":e.index_===W$1?n="$value":e.index_===b?n="$key":(assert(e.index_ instanceof PathIndex,"Unrecognized index type!"),n=e.index_.toString()),t.orderBy=stringify(n),e.startSet_){const n=e.startAfterSet_?"startAfter":"startAt";t[n]=stringify(e.indexStartValue_),e.startNameSet_&&(t[n]+=","+stringify(e.indexStartName_));}if(e.endSet_){const n=e.endBeforeSet_?"endBefore":"endAt";t[n]=stringify(e.indexEndValue_),e.endNameSet_&&(t[n]+=","+stringify(e.indexEndName_));}return e.limitSet_&&(e.isViewFromLeft()?t.limitToFirst=e.limit_:t.limitToLast=e.limit_),t}function queryParamsGetQueryObject(e){const t={};if(e.startSet_&&(t.sp=e.indexStartValue_,e.startNameSet_&&(t.sn=e.indexStartName_),t.sin=!e.startAfterSet_),e.endSet_&&(t.ep=e.indexEndValue_,e.endNameSet_&&(t.en=e.indexEndName_),t.ein=!e.endBeforeSet_),e.limitSet_){t.l=e.limit_;let n=e.viewFrom_;""===n&&(n=e.isViewFromLeft()?"l":"r"),t.vf=n;}return e.index_!==x&&(t.i=e.index_.toString()),t}class ReadonlyRestClient extends ServerActions{constructor(e,t,n,r){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=n,this.appCheckTokenProvider_=r,this.log_=logWrapper("p:rest:"),this.listens_={};}reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return void 0!==t?"tag$"+t:(assert(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}listen(e,t,n,r){const i=e._path.toString();this.log_("Listen called for "+i+" "+e._queryIdentifier);const o=ReadonlyRestClient.getListenId_(e,n),s={};this.listens_[o]=s;const a=queryParamsToRestQueryStringParameters(e._queryParams);this.restRequest_(i+".json",a,((e,t)=>{let a=t;if(404===e&&(a=null,e=null),null===e&&this.onDataUpdate_(i,a,!1,n),safeGet(this.listens_,o)===s){let t;t=e?401===e?"permission_denied":"rest_error:"+e:"ok",r(t,null);}}));}unlisten(e,t){const n=ReadonlyRestClient.getListenId_(e,t);delete this.listens_[n];}get(e){const t=queryParamsToRestQueryStringParameters(e._queryParams),n=e._path.toString(),r=new Deferred;return this.restRequest_(n+".json",t,((e,t)=>{let i=t;404===e&&(i=null,e=null),null===e?(this.onDataUpdate_(n,i,!1,null),r.resolve(i)):r.reject(new Error(i));})),r.promise}refreshAuthToken(e){}restRequest_(e,t={},n){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then((([r,i])=>{r&&r.accessToken&&(t.auth=r.accessToken),i&&i.token&&(t.ac=i.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+function querystring(e){const t=[];for(const[n,r]of Object.entries(e))Array.isArray(r)?r.forEach((e=>{t.push(encodeURIComponent(n)+"="+encodeURIComponent(e));})):t.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return t.length?"&"+t.join("&"):""}(t);this.log_("Sending REST request for "+o);const s=new XMLHttpRequest;s.onreadystatechange=()=>{if(n&&4===s.readyState){this.log_("REST Response for "+o+" received. status:",s.status,"response:",s.responseText);let e=null;if(s.status>=200&&s.status<300){try{e=jsonEval(s.responseText);}catch(e){warn("Failed to parse JSON response for "+o+": "+s.responseText);}n(null,e);}else 401!==s.status&&404!==s.status&&warn("Got unsuccessful REST response for "+o+" Status: "+s.status),n(s.status);n=null;}},s.open("GET",o,!0),s.send();}))}}class SnapshotHolder{constructor(){this.rootNode_=ChildrenNode.EMPTY_NODE;}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t);}}function newSparseSnapshotTree(){return {value:null,children:new Map}}function sparseSnapshotTreeRemember(e,t,n){if(pathIsEmpty(t))e.value=n,e.children.clear();else if(null!==e.value)e.value=e.value.updateChild(t,n);else {const r=pathGetFront(t);e.children.has(r)||e.children.set(r,newSparseSnapshotTree());sparseSnapshotTreeRemember(e.children.get(r),t=pathPopFront(t),n);}}function sparseSnapshotTreeForget(e,t){if(pathIsEmpty(t))return e.value=null,e.children.clear(),!0;if(null!==e.value){if(e.value.isLeafNode())return !1;{const n=e.value;return e.value=null,n.forEachChild(x,((t,n)=>{sparseSnapshotTreeRemember(e,new Path(t),n);})),sparseSnapshotTreeForget(e,t)}}if(e.children.size>0){const n=pathGetFront(t);if(t=pathPopFront(t),e.children.has(n)){sparseSnapshotTreeForget(e.children.get(n),t)&&e.children.delete(n);}return 0===e.children.size}return !0}function sparseSnapshotTreeForEachTree(e,t,n){null!==e.value?n(t,e.value):function sparseSnapshotTreeForEachChild(e,t){e.children.forEach(((e,n)=>{t(n,e);}));}(e,((e,r)=>{sparseSnapshotTreeForEachTree(r,new Path(t.toString()+"/"+e),n);}));}class StatsListener{constructor(e){this.collection_=e,this.last_=null;}get(){const e=this.collection_.get(),t=Object.assign({},e);return this.last_&&each(this.last_,((e,n)=>{t[e]=t[e]-n;})),this.last_=e,t}}class StatsReporter{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new StatsListener(e);const n=1e4+2e4*Math.random();setTimeoutNonBlocking(this.reportStats_.bind(this),Math.floor(n));}reportStats_(){const e=this.statsListener_.get(),t={};let n=!1;each(e,((e,r)=>{r>0&&contains(this.statsToReport_,e)&&(t[e]=r,n=!0);})),n&&this.server_.reportStats(t),setTimeoutNonBlocking(this.reportStats_.bind(this),Math.floor(2*Math.random()*3e5));}}var q;function newOperationSourceServerTaggedQuery(e){return {fromUser:!1,fromServer:!0,queryId:e,tagged:!0}}!function(e){e[e.OVERWRITE=0]="OVERWRITE",e[e.MERGE=1]="MERGE",e[e.ACK_USER_WRITE=2]="ACK_USER_WRITE",e[e.LISTEN_COMPLETE=3]="LISTEN_COMPLETE";}(q||(q={}));class AckUserWrite{constructor(e,t,n){this.path=e,this.affectedTree=t,this.revert=n,this.type=q.ACK_USER_WRITE,this.source={fromUser:!0,fromServer:!1,queryId:null,tagged:!1};}operationForChild(e){if(pathIsEmpty(this.path)){if(null!=this.affectedTree.value)return assert(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const t=this.affectedTree.subtree(new Path(e));return new AckUserWrite(newEmptyPath(),t,this.revert)}}return assert(pathGetFront(this.path)===e,"operationForChild called for unrelated child."),new AckUserWrite(pathPopFront(this.path),this.affectedTree,this.revert)}}class ListenComplete{constructor(e,t){this.source=e,this.path=t,this.type=q.LISTEN_COMPLETE;}operationForChild(e){return pathIsEmpty(this.path)?new ListenComplete(this.source,newEmptyPath()):new ListenComplete(this.source,pathPopFront(this.path))}}class Overwrite{constructor(e,t,n){this.source=e,this.path=t,this.snap=n,this.type=q.OVERWRITE;}operationForChild(e){return pathIsEmpty(this.path)?new Overwrite(this.source,newEmptyPath(),this.snap.getImmediateChild(e)):new Overwrite(this.source,pathPopFront(this.path),this.snap)}}class Merge{constructor(e,t,n){this.source=e,this.path=t,this.children=n,this.type=q.MERGE;}operationForChild(e){if(pathIsEmpty(this.path)){const t=this.children.subtree(new Path(e));return t.isEmpty()?null:t.value?new Overwrite(this.source,newEmptyPath(),t.value):new Merge(this.source,newEmptyPath(),t)}return assert(pathGetFront(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new Merge(this.source,pathPopFront(this.path),this.children)}toString(){return "Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}class CacheNode{constructor(e,t,n){this.node_=e,this.fullyInitialized_=t,this.filtered_=n;}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(pathIsEmpty(e))return this.isFullyInitialized()&&!this.filtered_;const t=pathGetFront(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}class EventGenerator{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex();}}function eventGeneratorGenerateEventsForType(e,t,n,r,i,o){const s=r.filter((e=>e.type===n));s.sort(((t,n)=>function eventGeneratorCompareChanges(e,t,n){if(null==t.childName||null==n.childName)throw assertionError("Should only compare child_ events.");const r=new NamedNode(t.childName,t.snapshotNode),i=new NamedNode(n.childName,n.snapshotNode);return e.index_.compare(r,i)}(e,t,n))),s.forEach((n=>{const r=function eventGeneratorMaterializeSingleChange(e,t,n){return "value"===t.type||"child_removed"===t.type||(t.prevName=n.getPredecessorChildName(t.childName,t.snapshotNode,e.index_)),t}(e,n,o);i.forEach((i=>{i.respondsTo(n.type)&&t.push(i.createEvent(r,e.query_));}));}));}function newViewCache(e,t){return {eventCache:e,serverCache:t}}function viewCacheUpdateEventSnap(e,t,n,r){return newViewCache(new CacheNode(t,n,r),e.serverCache)}function viewCacheUpdateServerSnap(e,t,n,r){return newViewCache(e.eventCache,new CacheNode(t,n,r))}function viewCacheGetCompleteEventSnap(e){return e.eventCache.isFullyInitialized()?e.eventCache.getNode():null}function viewCacheGetCompleteServerSnap(e){return e.serverCache.isFullyInitialized()?e.serverCache.getNode():null}let G;class ImmutableTree{constructor(e,t=(()=>(G||(G=new SortedMap(stringCompare)),G))()){this.value=e,this.children=t;}static fromObject(e){let t=new ImmutableTree(null);return each(e,((e,n)=>{t=t.set(new Path(e),n);})),t}isEmpty(){return null===this.value&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(null!=this.value&&t(this.value))return {path:newEmptyPath(),value:this.value};if(pathIsEmpty(e))return null;{const n=pathGetFront(e),r=this.children.get(n);if(null!==r){const i=r.findRootMostMatchingPathAndValue(pathPopFront(e),t);if(null!=i){return {path:pathChild(new Path(n),i.path),value:i.value}}return null}return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,(()=>!0))}subtree(e){if(pathIsEmpty(e))return this;{const t=pathGetFront(e),n=this.children.get(t);return null!==n?n.subtree(pathPopFront(e)):new ImmutableTree(null)}}set(e,t){if(pathIsEmpty(e))return new ImmutableTree(t,this.children);{const n=pathGetFront(e),r=(this.children.get(n)||new ImmutableTree(null)).set(pathPopFront(e),t),i=this.children.insert(n,r);return new ImmutableTree(this.value,i)}}remove(e){if(pathIsEmpty(e))return this.children.isEmpty()?new ImmutableTree(null):new ImmutableTree(null,this.children);{const t=pathGetFront(e),n=this.children.get(t);if(n){const r=n.remove(pathPopFront(e));let i;return i=r.isEmpty()?this.children.remove(t):this.children.insert(t,r),null===this.value&&i.isEmpty()?new ImmutableTree(null):new ImmutableTree(this.value,i)}return this}}get(e){if(pathIsEmpty(e))return this.value;{const t=pathGetFront(e),n=this.children.get(t);return n?n.get(pathPopFront(e)):null}}setTree(e,t){if(pathIsEmpty(e))return t;{const n=pathGetFront(e),r=(this.children.get(n)||new ImmutableTree(null)).setTree(pathPopFront(e),t);let i;return i=r.isEmpty()?this.children.remove(n):this.children.insert(n,r),new ImmutableTree(this.value,i)}}fold(e){return this.fold_(newEmptyPath(),e)}fold_(e,t){const n={};return this.children.inorderTraversal(((r,i)=>{n[r]=i.fold_(pathChild(e,r),t);})),t(e,this.value,n)}findOnPath(e,t){return this.findOnPath_(e,newEmptyPath(),t)}findOnPath_(e,t,n){const r=!!this.value&&n(t,this.value);if(r)return r;if(pathIsEmpty(e))return null;{const r=pathGetFront(e),i=this.children.get(r);return i?i.findOnPath_(pathPopFront(e),pathChild(t,r),n):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,newEmptyPath(),t)}foreachOnPath_(e,t,n){if(pathIsEmpty(e))return this;{this.value&&n(t,this.value);const r=pathGetFront(e),i=this.children.get(r);return i?i.foreachOnPath_(pathPopFront(e),pathChild(t,r),n):new ImmutableTree(null)}}foreach(e){this.foreach_(newEmptyPath(),e);}foreach_(e,t){this.children.inorderTraversal(((n,r)=>{r.foreach_(pathChild(e,n),t);})),this.value&&t(e,this.value);}foreachChild(e){this.children.inorderTraversal(((t,n)=>{n.value&&e(t,n.value);}));}}class CompoundWrite{constructor(e){this.writeTree_=e;}static empty(){return new CompoundWrite(new ImmutableTree(null))}}function compoundWriteAddWrite(e,t,n){if(pathIsEmpty(t))return new CompoundWrite(new ImmutableTree(n));{const r=e.writeTree_.findRootMostValueAndPath(t);if(null!=r){const i=r.path;let o=r.value;const s=newRelativePath(i,t);return o=o.updateChild(s,n),new CompoundWrite(e.writeTree_.set(i,o))}{const r=new ImmutableTree(n),i=e.writeTree_.setTree(t,r);return new CompoundWrite(i)}}}function compoundWriteAddWrites(e,t,n){let r=e;return each(n,((e,n)=>{r=compoundWriteAddWrite(r,pathChild(t,e),n);})),r}function compoundWriteRemoveWrite(e,t){if(pathIsEmpty(t))return CompoundWrite.empty();{const n=e.writeTree_.setTree(t,new ImmutableTree(null));return new CompoundWrite(n)}}function compoundWriteHasCompleteWrite(e,t){return null!=compoundWriteGetCompleteNode(e,t)}function compoundWriteGetCompleteNode(e,t){const n=e.writeTree_.findRootMostValueAndPath(t);return null!=n?e.writeTree_.get(n.path).getChild(newRelativePath(n.path,t)):null}function compoundWriteGetCompleteChildren(e){const t=[],n=e.writeTree_.value;return null!=n?n.isLeafNode()||n.forEachChild(x,((e,n)=>{t.push(new NamedNode(e,n));})):e.writeTree_.children.inorderTraversal(((e,n)=>{null!=n.value&&t.push(new NamedNode(e,n.value));})),t}function compoundWriteChildCompoundWrite(e,t){if(pathIsEmpty(t))return e;{const n=compoundWriteGetCompleteNode(e,t);return new CompoundWrite(null!=n?new ImmutableTree(n):e.writeTree_.subtree(t))}}function compoundWriteIsEmpty(e){return e.writeTree_.isEmpty()}function compoundWriteApply(e,t){return applySubtreeWrite(newEmptyPath(),e.writeTree_,t)}function applySubtreeWrite(e,t,n){if(null!=t.value)return n.updateChild(e,t.value);{let r=null;return t.children.inorderTraversal(((t,i)=>{".priority"===t?(assert(null!==i.value,"Priority writes must always be leaf nodes"),r=i.value):n=applySubtreeWrite(pathChild(e,t),i,n);})),n.getChild(e).isEmpty()||null===r||(n=n.updateChild(pathChild(e,".priority"),r)),n}}function writeTreeChildWrites(e,t){return newWriteTreeRef(t,e)}function writeTreeRemoveWrite(e,t){const n=e.allWrites.findIndex((e=>e.writeId===t));assert(n>=0,"removeWrite called with nonexistent writeId.");const r=e.allWrites[n];e.allWrites.splice(n,1);let i=r.visible,o=!1,s=e.allWrites.length-1;for(;i&&s>=0;){const t=e.allWrites[s];t.visible&&(s>=n&&writeTreeRecordContainsPath_(t,r.path)?i=!1:pathContains(r.path,t.path)&&(o=!0)),s--;}if(i){if(o)return function writeTreeResetTree_(e){e.visibleWrites=writeTreeLayerTree_(e.allWrites,writeTreeDefaultFilter_,newEmptyPath()),e.allWrites.length>0?e.lastWriteId=e.allWrites[e.allWrites.length-1].writeId:e.lastWriteId=-1;}(e),!0;if(r.snap)e.visibleWrites=compoundWriteRemoveWrite(e.visibleWrites,r.path);else {each(r.children,(t=>{e.visibleWrites=compoundWriteRemoveWrite(e.visibleWrites,pathChild(r.path,t));}));}return !0}return !1}function writeTreeRecordContainsPath_(e,t){if(e.snap)return pathContains(e.path,t);for(const n in e.children)if(e.children.hasOwnProperty(n)&&pathContains(pathChild(e.path,n),t))return !0;return !1}function writeTreeDefaultFilter_(e){return e.visible}function writeTreeLayerTree_(e,t,n){let r=CompoundWrite.empty();for(let i=0;i<e.length;++i){const o=e[i];if(t(o)){const e=o.path;let t;if(o.snap)pathContains(n,e)?(t=newRelativePath(n,e),r=compoundWriteAddWrite(r,t,o.snap)):pathContains(e,n)&&(t=newRelativePath(e,n),r=compoundWriteAddWrite(r,newEmptyPath(),o.snap.getChild(t)));else {if(!o.children)throw assertionError("WriteRecord should have .snap or .children");if(pathContains(n,e))t=newRelativePath(n,e),r=compoundWriteAddWrites(r,t,o.children);else if(pathContains(e,n))if(t=newRelativePath(e,n),pathIsEmpty(t))r=compoundWriteAddWrites(r,newEmptyPath(),o.children);else {const e=safeGet(o.children,pathGetFront(t));if(e){const n=e.getChild(pathPopFront(t));r=compoundWriteAddWrite(r,newEmptyPath(),n);}}}}}return r}function writeTreeCalcCompleteEventCache(e,t,n,r,i){if(r||i){const o=compoundWriteChildCompoundWrite(e.visibleWrites,t);if(!i&&compoundWriteIsEmpty(o))return n;if(i||null!=n||compoundWriteHasCompleteWrite(o,newEmptyPath())){const filter=function(e){return (e.visible||i)&&(!r||!~r.indexOf(e.writeId))&&(pathContains(e.path,t)||pathContains(t,e.path))};return compoundWriteApply(writeTreeLayerTree_(e.allWrites,filter,t),n||ChildrenNode.EMPTY_NODE)}return null}{const r=compoundWriteGetCompleteNode(e.visibleWrites,t);if(null!=r)return r;{const r=compoundWriteChildCompoundWrite(e.visibleWrites,t);if(compoundWriteIsEmpty(r))return n;if(null!=n||compoundWriteHasCompleteWrite(r,newEmptyPath())){return compoundWriteApply(r,n||ChildrenNode.EMPTY_NODE)}return null}}}function writeTreeRefCalcCompleteEventCache(e,t,n,r){return writeTreeCalcCompleteEventCache(e.writeTree,e.treePath,t,n,r)}function writeTreeRefCalcCompleteEventChildren(e,t){return function writeTreeCalcCompleteEventChildren(e,t,n){let r=ChildrenNode.EMPTY_NODE;const i=compoundWriteGetCompleteNode(e.visibleWrites,t);if(i)return i.isLeafNode()||i.forEachChild(x,((e,t)=>{r=r.updateImmediateChild(e,t);})),r;if(n){const i=compoundWriteChildCompoundWrite(e.visibleWrites,t);return n.forEachChild(x,((e,t)=>{const n=compoundWriteApply(compoundWriteChildCompoundWrite(i,new Path(e)),t);r=r.updateImmediateChild(e,n);})),compoundWriteGetCompleteChildren(i).forEach((e=>{r=r.updateImmediateChild(e.name,e.node);})),r}return compoundWriteGetCompleteChildren(compoundWriteChildCompoundWrite(e.visibleWrites,t)).forEach((e=>{r=r.updateImmediateChild(e.name,e.node);})),r}(e.writeTree,e.treePath,t)}function writeTreeRefCalcEventCacheAfterServerOverwrite(e,t,n,r){return function writeTreeCalcEventCacheAfterServerOverwrite(e,t,n,r,i){assert(r||i,"Either existingEventSnap or existingServerSnap must exist");const o=pathChild(t,n);if(compoundWriteHasCompleteWrite(e.visibleWrites,o))return null;{const t=compoundWriteChildCompoundWrite(e.visibleWrites,o);return compoundWriteIsEmpty(t)?i.getChild(n):compoundWriteApply(t,i.getChild(n))}}(e.writeTree,e.treePath,t,n,r)}function writeTreeRefShadowingWrite(e,t){return function writeTreeShadowingWrite(e,t){return compoundWriteGetCompleteNode(e.visibleWrites,t)}(e.writeTree,pathChild(e.treePath,t))}function writeTreeRefCalcIndexedSlice(e,t,n,r,i,o){return function writeTreeCalcIndexedSlice(e,t,n,r,i,o,s){let a;const l=compoundWriteChildCompoundWrite(e.visibleWrites,t),h=compoundWriteGetCompleteNode(l,newEmptyPath());if(null!=h)a=h;else {if(null==n)return [];a=compoundWriteApply(l,n);}if(a=a.withIndex(s),a.isEmpty()||a.isLeafNode())return [];{const e=[],t=s.getCompare(),n=o?a.getReverseIteratorFrom(r,s):a.getIteratorFrom(r,s);let l=n.getNext();for(;l&&e.length<i;)0!==t(l,r)&&e.push(l),l=n.getNext();return e}}(e.writeTree,e.treePath,t,n,r,i,o)}function writeTreeRefCalcCompleteChild(e,t,n){return function writeTreeCalcCompleteChild(e,t,n,r){const i=pathChild(t,n),o=compoundWriteGetCompleteNode(e.visibleWrites,i);if(null!=o)return o;if(r.isCompleteForChild(n))return compoundWriteApply(compoundWriteChildCompoundWrite(e.visibleWrites,i),r.getNode().getImmediateChild(n));return null}(e.writeTree,e.treePath,t,n)}function writeTreeRefChild(e,t){return newWriteTreeRef(pathChild(e.treePath,t),e.writeTree)}function newWriteTreeRef(e,t){return {treePath:e,writeTree:t}}class ChildChangeAccumulator{constructor(){this.changeMap=new Map;}trackChildChange(e){const t=e.type,n=e.childName;assert("child_added"===t||"child_changed"===t||"child_removed"===t,"Only child changes supported for tracking"),assert(".priority"!==n,"Only non-priority child changes can be tracked.");const r=this.changeMap.get(n);if(r){const i=r.type;if("child_added"===t&&"child_removed"===i)this.changeMap.set(n,changeChildChanged(n,e.snapshotNode,r.snapshotNode));else if("child_removed"===t&&"child_added"===i)this.changeMap.delete(n);else if("child_removed"===t&&"child_changed"===i)this.changeMap.set(n,changeChildRemoved(n,r.oldSnap));else if("child_changed"===t&&"child_added"===i)this.changeMap.set(n,changeChildAdded(n,e.snapshotNode));else {if("child_changed"!==t||"child_changed"!==i)throw assertionError("Illegal combination of changes: "+e+" occurred after "+r);this.changeMap.set(n,changeChildChanged(n,e.snapshotNode,r.oldSnap));}}else this.changeMap.set(n,e);}getChanges(){return Array.from(this.changeMap.values())}}const Q=new class NoCompleteChildSource_{getCompleteChild(e){return null}getChildAfterChild(e,t,n){return null}};class WriteTreeCompleteChildSource{constructor(e,t,n=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=n;}getCompleteChild(e){const t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{const t=null!=this.optCompleteServerCache_?new CacheNode(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return writeTreeRefCalcCompleteChild(this.writes_,e,t)}}getChildAfterChild(e,t,n){const r=null!=this.optCompleteServerCache_?this.optCompleteServerCache_:viewCacheGetCompleteServerSnap(this.viewCache_),i=writeTreeRefCalcIndexedSlice(this.writes_,r,t,1,n,e);return 0===i.length?null:i[0]}}function viewProcessorApplyOperation(e,t,n,r,i){const o=new ChildChangeAccumulator;let s,a;if(n.type===q.OVERWRITE){const l=n;l.source.fromUser?s=viewProcessorApplyUserOverwrite(e,t,l.path,l.snap,r,i,o):(assert(l.source.fromServer,"Unknown source."),a=l.source.tagged||t.serverCache.isFiltered()&&!pathIsEmpty(l.path),s=viewProcessorApplyServerOverwrite(e,t,l.path,l.snap,r,i,a,o));}else if(n.type===q.MERGE){const l=n;l.source.fromUser?s=function viewProcessorApplyUserMerge(e,t,n,r,i,o,s){let a=t;return r.foreach(((r,l)=>{const h=pathChild(n,r);viewProcessorCacheHasChild(t,pathGetFront(h))&&(a=viewProcessorApplyUserOverwrite(e,a,h,l,i,o,s));})),r.foreach(((r,l)=>{const h=pathChild(n,r);viewProcessorCacheHasChild(t,pathGetFront(h))||(a=viewProcessorApplyUserOverwrite(e,a,h,l,i,o,s));})),a}(e,t,l.path,l.children,r,i,o):(assert(l.source.fromServer,"Unknown source."),a=l.source.tagged||t.serverCache.isFiltered(),s=viewProcessorApplyServerMerge(e,t,l.path,l.children,r,i,a,o));}else if(n.type===q.ACK_USER_WRITE){const a=n;s=a.revert?function viewProcessorRevertUserWrite(e,t,n,r,i,o){let s;if(null!=writeTreeRefShadowingWrite(r,n))return t;{const a=new WriteTreeCompleteChildSource(r,t,i),l=t.eventCache.getNode();let h;if(pathIsEmpty(n)||".priority"===pathGetFront(n)){let n;if(t.serverCache.isFullyInitialized())n=writeTreeRefCalcCompleteEventCache(r,viewCacheGetCompleteServerSnap(t));else {const e=t.serverCache.getNode();assert(e instanceof ChildrenNode,"serverChildren would be complete if leaf node"),n=writeTreeRefCalcCompleteEventChildren(r,e);}n=n,h=e.filter.updateFullNode(l,n,o);}else {const i=pathGetFront(n);let c=writeTreeRefCalcCompleteChild(r,i,t.serverCache);null==c&&t.serverCache.isCompleteForChild(i)&&(c=l.getImmediateChild(i)),h=null!=c?e.filter.updateChild(l,i,c,pathPopFront(n),a,o):t.eventCache.getNode().hasChild(i)?e.filter.updateChild(l,i,ChildrenNode.EMPTY_NODE,pathPopFront(n),a,o):l,h.isEmpty()&&t.serverCache.isFullyInitialized()&&(s=writeTreeRefCalcCompleteEventCache(r,viewCacheGetCompleteServerSnap(t)),s.isLeafNode()&&(h=e.filter.updateFullNode(h,s,o)));}return s=t.serverCache.isFullyInitialized()||null!=writeTreeRefShadowingWrite(r,newEmptyPath()),viewCacheUpdateEventSnap(t,h,s,e.filter.filtersNodes())}}(e,t,a.path,r,i,o):function viewProcessorAckUserWrite(e,t,n,r,i,o,s){if(null!=writeTreeRefShadowingWrite(i,n))return t;const a=t.serverCache.isFiltered(),l=t.serverCache;if(null!=r.value){if(pathIsEmpty(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return viewProcessorApplyServerOverwrite(e,t,n,l.getNode().getChild(n),i,o,a,s);if(pathIsEmpty(n)){let r=new ImmutableTree(null);return l.getNode().forEachChild(b,((e,t)=>{r=r.set(new Path(e),t);})),viewProcessorApplyServerMerge(e,t,n,r,i,o,a,s)}return t}{let h=new ImmutableTree(null);return r.foreach(((e,t)=>{const r=pathChild(n,e);l.isCompleteForPath(r)&&(h=h.set(e,l.getNode().getChild(r)));})),viewProcessorApplyServerMerge(e,t,n,h,i,o,a,s)}}(e,t,a.path,a.affectedTree,r,i,o);}else {if(n.type!==q.LISTEN_COMPLETE)throw assertionError("Unknown operation type: "+n.type);s=function viewProcessorListenComplete(e,t,n,r,i){const o=t.serverCache,s=viewCacheUpdateServerSnap(t,o.getNode(),o.isFullyInitialized()||pathIsEmpty(n),o.isFiltered());return viewProcessorGenerateEventCacheAfterServerEvent(e,s,n,r,Q,i)}(e,t,n.path,r,o);}const l=o.getChanges();return function viewProcessorMaybeAddValueEvent(e,t,n){const r=t.eventCache;if(r.isFullyInitialized()){const i=r.getNode().isLeafNode()||r.getNode().isEmpty(),o=viewCacheGetCompleteEventSnap(e);(n.length>0||!e.eventCache.isFullyInitialized()||i&&!r.getNode().equals(o)||!r.getNode().getPriority().equals(o.getPriority()))&&n.push(changeValue(viewCacheGetCompleteEventSnap(t)));}}(t,s,l),{viewCache:s,changes:l}}function viewProcessorGenerateEventCacheAfterServerEvent(e,t,n,r,i,o){const s=t.eventCache;if(null!=writeTreeRefShadowingWrite(r,n))return t;{let a,l;if(pathIsEmpty(n))if(assert(t.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),t.serverCache.isFiltered()){const n=viewCacheGetCompleteServerSnap(t),i=writeTreeRefCalcCompleteEventChildren(r,n instanceof ChildrenNode?n:ChildrenNode.EMPTY_NODE);a=e.filter.updateFullNode(t.eventCache.getNode(),i,o);}else {const n=writeTreeRefCalcCompleteEventCache(r,viewCacheGetCompleteServerSnap(t));a=e.filter.updateFullNode(t.eventCache.getNode(),n,o);}else {const h=pathGetFront(n);if(".priority"===h){assert(1===pathGetLength(n),"Can't have a priority with additional path components");const i=s.getNode();l=t.serverCache.getNode();const o=writeTreeRefCalcEventCacheAfterServerOverwrite(r,n,i,l);a=null!=o?e.filter.updatePriority(i,o):s.getNode();}else {const c=pathPopFront(n);let d;if(s.isCompleteForChild(h)){l=t.serverCache.getNode();const e=writeTreeRefCalcEventCacheAfterServerOverwrite(r,n,s.getNode(),l);d=null!=e?s.getNode().getImmediateChild(h).updateChild(c,e):s.getNode().getImmediateChild(h);}else d=writeTreeRefCalcCompleteChild(r,h,t.serverCache);a=null!=d?e.filter.updateChild(s.getNode(),h,d,c,i,o):s.getNode();}}return viewCacheUpdateEventSnap(t,a,s.isFullyInitialized()||pathIsEmpty(n),e.filter.filtersNodes())}}function viewProcessorApplyServerOverwrite(e,t,n,r,i,o,s,a){const l=t.serverCache;let h;const c=s?e.filter:e.filter.getIndexedFilter();if(pathIsEmpty(n))h=c.updateFullNode(l.getNode(),r,null);else if(c.filtersNodes()&&!l.isFiltered()){const e=l.getNode().updateChild(n,r);h=c.updateFullNode(l.getNode(),e,null);}else {const e=pathGetFront(n);if(!l.isCompleteForPath(n)&&pathGetLength(n)>1)return t;const i=pathPopFront(n),o=l.getNode().getImmediateChild(e).updateChild(i,r);h=".priority"===e?c.updatePriority(l.getNode(),o):c.updateChild(l.getNode(),e,o,i,Q,null);}const d=viewCacheUpdateServerSnap(t,h,l.isFullyInitialized()||pathIsEmpty(n),c.filtersNodes());return viewProcessorGenerateEventCacheAfterServerEvent(e,d,n,i,new WriteTreeCompleteChildSource(i,d,o),a)}function viewProcessorApplyUserOverwrite(e,t,n,r,i,o,s){const a=t.eventCache;let l,h;const c=new WriteTreeCompleteChildSource(i,t,o);if(pathIsEmpty(n))h=e.filter.updateFullNode(t.eventCache.getNode(),r,s),l=viewCacheUpdateEventSnap(t,h,!0,e.filter.filtersNodes());else {const i=pathGetFront(n);if(".priority"===i)h=e.filter.updatePriority(t.eventCache.getNode(),r),l=viewCacheUpdateEventSnap(t,h,a.isFullyInitialized(),a.isFiltered());else {const o=pathPopFront(n),h=a.getNode().getImmediateChild(i);let d;if(pathIsEmpty(o))d=r;else {const e=c.getCompleteChild(i);d=null!=e?".priority"===pathGetBack(o)&&e.getChild(pathParent(o)).isEmpty()?e:e.updateChild(o,r):ChildrenNode.EMPTY_NODE;}if(h.equals(d))l=t;else {l=viewCacheUpdateEventSnap(t,e.filter.updateChild(a.getNode(),i,d,o,c,s),a.isFullyInitialized(),e.filter.filtersNodes());}}}return l}function viewProcessorCacheHasChild(e,t){return e.eventCache.isCompleteForChild(t)}function viewProcessorApplyMerge(e,t,n){return n.foreach(((e,n)=>{t=t.updateChild(e,n);})),t}function viewProcessorApplyServerMerge(e,t,n,r,i,o,s,a){if(t.serverCache.getNode().isEmpty()&&!t.serverCache.isFullyInitialized())return t;let l,h=t;l=pathIsEmpty(n)?r:new ImmutableTree(null).setTree(n,r);const c=t.serverCache.getNode();return l.children.inorderTraversal(((n,r)=>{if(c.hasChild(n)){const l=viewProcessorApplyMerge(0,t.serverCache.getNode().getImmediateChild(n),r);h=viewProcessorApplyServerOverwrite(e,h,new Path(n),l,i,o,s,a);}})),l.children.inorderTraversal(((n,r)=>{const l=!t.serverCache.isCompleteForChild(n)&&null===r.value;if(!c.hasChild(n)&&!l){const l=viewProcessorApplyMerge(0,t.serverCache.getNode().getImmediateChild(n),r);h=viewProcessorApplyServerOverwrite(e,h,new Path(n),l,i,o,s,a);}})),h}class View{constructor(e,t){this.query_=e,this.eventRegistrations_=[];const n=this.query_._queryParams,r=new IndexedFilter(n.getIndex()),i=function queryParamsGetNodeFilter(e){return e.loadsAllData()?new IndexedFilter(e.getIndex()):e.hasLimit()?new LimitedFilter(e):new RangedFilter(e)}(n);this.processor_=function newViewProcessor(e){return {filter:e}}(i);const o=t.serverCache,s=t.eventCache,a=r.updateFullNode(ChildrenNode.EMPTY_NODE,o.getNode(),null),l=i.updateFullNode(ChildrenNode.EMPTY_NODE,s.getNode(),null),h=new CacheNode(a,o.isFullyInitialized(),r.filtersNodes()),c=new CacheNode(l,s.isFullyInitialized(),i.filtersNodes());this.viewCache_=newViewCache(c,h),this.eventGenerator_=new EventGenerator(this.query_);}get query(){return this.query_}}function viewGetCompleteServerCache(e,t){const n=viewCacheGetCompleteServerSnap(e.viewCache_);return n&&(e.query._queryParams.loadsAllData()||!pathIsEmpty(t)&&!n.getImmediateChild(pathGetFront(t)).isEmpty())?n.getChild(t):null}function viewIsEmpty(e){return 0===e.eventRegistrations_.length}function viewRemoveEventRegistration(e,t,n){const r=[];if(n){assert(null==t,"A cancel should cancel all event registrations.");const i=e.query._path;e.eventRegistrations_.forEach((e=>{const t=e.createCancelEvent(n,i);t&&r.push(t);}));}if(t){let n=[];for(let r=0;r<e.eventRegistrations_.length;++r){const i=e.eventRegistrations_[r];if(i.matches(t)){if(t.hasAnyCallback()){n=n.concat(e.eventRegistrations_.slice(r+1));break}}else n.push(i);}e.eventRegistrations_=n;}else e.eventRegistrations_=[];return r}function viewApplyOperation(e,t,n,r){t.type===q.MERGE&&null!==t.source.queryId&&(assert(viewCacheGetCompleteServerSnap(e.viewCache_),"We should always have a full cache before handling merges"),assert(viewCacheGetCompleteEventSnap(e.viewCache_),"Missing event cache, even though we have a server cache"));const i=e.viewCache_,o=viewProcessorApplyOperation(e.processor_,i,t,n,r);return function viewProcessorAssertIndexed(e,t){assert(t.eventCache.getNode().isIndexed(e.filter.getIndex()),"Event snap not indexed"),assert(t.serverCache.getNode().isIndexed(e.filter.getIndex()),"Server snap not indexed");}(e.processor_,o.viewCache),assert(o.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),e.viewCache_=o.viewCache,viewGenerateEventsForChanges_(e,o.changes,o.viewCache.eventCache.getNode(),null)}function viewGenerateEventsForChanges_(e,t,n,r){const i=r?[r]:e.eventRegistrations_;return function eventGeneratorGenerateEventsForChanges(e,t,n,r){const i=[],o=[];return t.forEach((t=>{"child_changed"===t.type&&e.index_.indexedValueChanged(t.oldSnap,t.snapshotNode)&&o.push(function changeChildMoved(e,t){return {type:"child_moved",snapshotNode:t,childName:e}}(t.childName,t.snapshotNode));})),eventGeneratorGenerateEventsForType(e,i,"child_removed",t,r,n),eventGeneratorGenerateEventsForType(e,i,"child_added",t,r,n),eventGeneratorGenerateEventsForType(e,i,"child_moved",o,r,n),eventGeneratorGenerateEventsForType(e,i,"child_changed",t,r,n),eventGeneratorGenerateEventsForType(e,i,"value",t,r,n),i}(e.eventGenerator_,t,n,i)}let U,B;class SyncPoint{constructor(){this.views=new Map;}}function syncPointApplyOperation(e,t,n,r){const i=t.source.queryId;if(null!==i){const o=e.views.get(i);return assert(null!=o,"SyncTree gave us an op for an invalid query."),viewApplyOperation(o,t,n,r)}{let i=[];for(const o of e.views.values())i=i.concat(viewApplyOperation(o,t,n,r));return i}}function syncPointGetView(e,t,n,r,i){const o=t._queryIdentifier,s=e.views.get(o);if(!s){let e=writeTreeRefCalcCompleteEventCache(n,i?r:null),o=!1;e?o=!0:r instanceof ChildrenNode?(e=writeTreeRefCalcCompleteEventChildren(n,r),o=!1):(e=ChildrenNode.EMPTY_NODE,o=!1);const s=newViewCache(new CacheNode(e,o,!1),new CacheNode(r,i,!1));return new View(t,s)}return s}function syncPointAddEventRegistration(e,t,n,r,i,o){const s=syncPointGetView(e,t,r,i,o);return e.views.has(t._queryIdentifier)||e.views.set(t._queryIdentifier,s),function viewAddEventRegistration(e,t){e.eventRegistrations_.push(t);}(s,n),function viewGetInitialEvents(e,t){const n=e.viewCache_.eventCache,r=[];n.getNode().isLeafNode()||n.getNode().forEachChild(x,((e,t)=>{r.push(changeChildAdded(e,t));}));return n.isFullyInitialized()&&r.push(changeValue(n.getNode())),viewGenerateEventsForChanges_(e,r,n.getNode(),t)}(s,n)}function syncPointRemoveEventRegistration(e,t,n,r){const i=t._queryIdentifier,o=[];let s=[];const a=syncPointHasCompleteView(e);if("default"===i)for(const[t,i]of e.views.entries())s=s.concat(viewRemoveEventRegistration(i,n,r)),viewIsEmpty(i)&&(e.views.delete(t),i.query._queryParams.loadsAllData()||o.push(i.query));else {const t=e.views.get(i);t&&(s=s.concat(viewRemoveEventRegistration(t,n,r)),viewIsEmpty(t)&&(e.views.delete(i),t.query._queryParams.loadsAllData()||o.push(t.query)));}return a&&!syncPointHasCompleteView(e)&&o.push(new(function syncPointGetReferenceConstructor(){return assert(U,"Reference.ts has not been loaded"),U}())(t._repo,t._path)),{removed:o,events:s}}function syncPointGetQueryViews(e){const t=[];for(const n of e.views.values())n.query._queryParams.loadsAllData()||t.push(n);return t}function syncPointGetCompleteServerCache(e,t){let n=null;for(const r of e.views.values())n=n||viewGetCompleteServerCache(r,t);return n}function syncPointViewForQuery(e,t){if(t._queryParams.loadsAllData())return syncPointGetCompleteView(e);{const n=t._queryIdentifier;return e.views.get(n)}}function syncPointViewExistsForQuery(e,t){return null!=syncPointViewForQuery(e,t)}function syncPointHasCompleteView(e){return null!=syncPointGetCompleteView(e)}function syncPointGetCompleteView(e){for(const t of e.views.values())if(t.query._queryParams.loadsAllData())return t;return null}let V=1;class SyncTree{constructor(e){this.listenProvider_=e,this.syncPointTree_=new ImmutableTree(null),this.pendingWriteTree_=function newWriteTree(){return {visibleWrites:CompoundWrite.empty(),allWrites:[],lastWriteId:-1}}(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map;}}function syncTreeApplyUserOverwrite(e,t,n,r,i){return function writeTreeAddOverwrite(e,t,n,r,i){assert(r>e.lastWriteId,"Stacking an older write on top of newer ones"),void 0===i&&(i=!0),e.allWrites.push({path:t,snap:n,writeId:r,visible:i}),i&&(e.visibleWrites=compoundWriteAddWrite(e.visibleWrites,t,n)),e.lastWriteId=r;}(e.pendingWriteTree_,t,n,r,i),i?syncTreeApplyOperationToSyncPoints_(e,new Overwrite({fromUser:!0,fromServer:!1,queryId:null,tagged:!1},t,n)):[]}function syncTreeApplyUserMerge(e,t,n,r){!function writeTreeAddMerge(e,t,n,r){assert(r>e.lastWriteId,"Stacking an older merge on top of newer ones"),e.allWrites.push({path:t,children:n,writeId:r,visible:!0}),e.visibleWrites=compoundWriteAddWrites(e.visibleWrites,t,n),e.lastWriteId=r;}(e.pendingWriteTree_,t,n,r);const i=ImmutableTree.fromObject(n);return syncTreeApplyOperationToSyncPoints_(e,new Merge({fromUser:!0,fromServer:!1,queryId:null,tagged:!1},t,i))}function syncTreeAckUserWrite(e,t,n=!1){const r=function writeTreeGetWrite(e,t){for(let n=0;n<e.allWrites.length;n++){const r=e.allWrites[n];if(r.writeId===t)return r}return null}(e.pendingWriteTree_,t);if(writeTreeRemoveWrite(e.pendingWriteTree_,t)){let t=new ImmutableTree(null);return null!=r.snap?t=t.set(newEmptyPath(),!0):each(r.children,(e=>{t=t.set(new Path(e),!0);})),syncTreeApplyOperationToSyncPoints_(e,new AckUserWrite(r.path,t,n))}return []}function syncTreeApplyServerOverwrite(e,t,n){return syncTreeApplyOperationToSyncPoints_(e,new Overwrite({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t,n))}function syncTreeRemoveEventRegistration(e,t,n,r,i=!1){const o=t._path,s=e.syncPointTree_.get(o);let a=[];if(s&&("default"===t._queryIdentifier||syncPointViewExistsForQuery(s,t))){const l=syncPointRemoveEventRegistration(s,t,n,r);(function syncPointIsEmpty(e){return 0===e.views.size})(s)&&(e.syncPointTree_=e.syncPointTree_.remove(o));const h=l.removed;if(a=l.events,!i){const n=-1!==h.findIndex((e=>e._queryParams.loadsAllData())),i=e.syncPointTree_.findOnPath(o,((e,t)=>syncPointHasCompleteView(t)));if(n&&!i){const t=e.syncPointTree_.subtree(o);if(!t.isEmpty()){const n=function syncTreeCollectDistinctViewsForSubTree_(e){return e.fold(((e,t,n)=>{if(t&&syncPointHasCompleteView(t)){return [syncPointGetCompleteView(t)]}{let e=[];return t&&(e=syncPointGetQueryViews(t)),each(n,((t,n)=>{e=e.concat(n);})),e}}))}(t);for(let t=0;t<n.length;++t){const r=n[t],i=r.query,o=syncTreeCreateListenerForView_(e,r);e.listenProvider_.startListening(syncTreeQueryForListening_(i),syncTreeTagForQuery(e,i),o.hashFn,o.onComplete);}}}if(!i&&h.length>0&&!r)if(n){const n=null;e.listenProvider_.stopListening(syncTreeQueryForListening_(t),n);}else h.forEach((t=>{const n=e.queryToTagMap.get(syncTreeMakeQueryKey_(t));e.listenProvider_.stopListening(syncTreeQueryForListening_(t),n);}));}!function syncTreeRemoveTags_(e,t){for(let n=0;n<t.length;++n){const r=t[n];if(!r._queryParams.loadsAllData()){const t=syncTreeMakeQueryKey_(r),n=e.queryToTagMap.get(t);e.queryToTagMap.delete(t),e.tagToQueryMap.delete(n);}}}(e,h);}return a}function syncTreeApplyTaggedQueryOverwrite(e,t,n,r){const i=syncTreeQueryKeyForTag_(e,r);if(null!=i){const r=syncTreeParseQueryKey_(i),o=r.path,s=r.queryId,a=newRelativePath(o,t);return syncTreeApplyTaggedOperation_(e,o,new Overwrite(newOperationSourceServerTaggedQuery(s),a,n))}return []}function syncTreeAddEventRegistration(e,t,n,r=!1){const i=t._path;let o=null,s=!1;e.syncPointTree_.foreachOnPath(i,((e,t)=>{const n=newRelativePath(e,i);o=o||syncPointGetCompleteServerCache(t,n),s=s||syncPointHasCompleteView(t);}));let a,l=e.syncPointTree_.get(i);if(l?(s=s||syncPointHasCompleteView(l),o=o||syncPointGetCompleteServerCache(l,newEmptyPath())):(l=new SyncPoint,e.syncPointTree_=e.syncPointTree_.set(i,l)),null!=o)a=!0;else {a=!1,o=ChildrenNode.EMPTY_NODE;e.syncPointTree_.subtree(i).foreachChild(((e,t)=>{const n=syncPointGetCompleteServerCache(t,newEmptyPath());n&&(o=o.updateImmediateChild(e,n));}));}const h=syncPointViewExistsForQuery(l,t);if(!h&&!t._queryParams.loadsAllData()){const n=syncTreeMakeQueryKey_(t);assert(!e.queryToTagMap.has(n),"View does not exist, but we have a tag");const r=function syncTreeGetNextQueryTag_(){return V++}();e.queryToTagMap.set(n,r),e.tagToQueryMap.set(r,n);}let c=syncPointAddEventRegistration(l,t,n,writeTreeChildWrites(e.pendingWriteTree_,i),o,a);if(!h&&!s&&!r){const n=syncPointViewForQuery(l,t);c=c.concat(function syncTreeSetupListener_(e,t,n){const r=t._path,i=syncTreeTagForQuery(e,t),o=syncTreeCreateListenerForView_(e,n),s=e.listenProvider_.startListening(syncTreeQueryForListening_(t),i,o.hashFn,o.onComplete),a=e.syncPointTree_.subtree(r);if(i)assert(!syncPointHasCompleteView(a.value),"If we're adding a query, it shouldn't be shadowed");else {const t=a.fold(((e,t,n)=>{if(!pathIsEmpty(e)&&t&&syncPointHasCompleteView(t))return [syncPointGetCompleteView(t).query];{let e=[];return t&&(e=e.concat(syncPointGetQueryViews(t).map((e=>e.query)))),each(n,((t,n)=>{e=e.concat(n);})),e}}));for(let n=0;n<t.length;++n){const r=t[n];e.listenProvider_.stopListening(syncTreeQueryForListening_(r),syncTreeTagForQuery(e,r));}}return s}(e,t,n));}return c}function syncTreeCalcCompleteEventCache(e,t,n){const r=e.pendingWriteTree_,i=e.syncPointTree_.findOnPath(t,((e,n)=>{const r=syncPointGetCompleteServerCache(n,newRelativePath(e,t));if(r)return r}));return writeTreeCalcCompleteEventCache(r,t,i,n,!0)}function syncTreeGetServerValue(e,t){const n=t._path;let r=null;e.syncPointTree_.foreachOnPath(n,((e,t)=>{const i=newRelativePath(e,n);r=r||syncPointGetCompleteServerCache(t,i);}));let i=e.syncPointTree_.get(n);i?r=r||syncPointGetCompleteServerCache(i,newEmptyPath()):(i=new SyncPoint,e.syncPointTree_=e.syncPointTree_.set(n,i));const o=null!=r,s=o?new CacheNode(r,!0,!1):null;return function viewGetCompleteNode(e){return viewCacheGetCompleteEventSnap(e.viewCache_)}(syncPointGetView(i,t,writeTreeChildWrites(e.pendingWriteTree_,t._path),o?s.getNode():ChildrenNode.EMPTY_NODE,o))}function syncTreeApplyOperationToSyncPoints_(e,t){return syncTreeApplyOperationHelper_(t,e.syncPointTree_,null,writeTreeChildWrites(e.pendingWriteTree_,newEmptyPath()))}function syncTreeApplyOperationHelper_(e,t,n,r){if(pathIsEmpty(e.path))return syncTreeApplyOperationDescendantsHelper_(e,t,n,r);{const i=t.get(newEmptyPath());null==n&&null!=i&&(n=syncPointGetCompleteServerCache(i,newEmptyPath()));let o=[];const s=pathGetFront(e.path),a=e.operationForChild(s),l=t.children.get(s);if(l&&a){const e=n?n.getImmediateChild(s):null,t=writeTreeRefChild(r,s);o=o.concat(syncTreeApplyOperationHelper_(a,l,e,t));}return i&&(o=o.concat(syncPointApplyOperation(i,e,r,n))),o}}function syncTreeApplyOperationDescendantsHelper_(e,t,n,r){const i=t.get(newEmptyPath());null==n&&null!=i&&(n=syncPointGetCompleteServerCache(i,newEmptyPath()));let o=[];return t.children.inorderTraversal(((t,i)=>{const s=n?n.getImmediateChild(t):null,a=writeTreeRefChild(r,t),l=e.operationForChild(t);l&&(o=o.concat(syncTreeApplyOperationDescendantsHelper_(l,i,s,a)));})),i&&(o=o.concat(syncPointApplyOperation(i,e,r,n))),o}function syncTreeCreateListenerForView_(e,t){const n=t.query,r=syncTreeTagForQuery(e,n);return {hashFn:()=>{const e=function viewGetServerCache(e){return e.viewCache_.serverCache.getNode()}(t)||ChildrenNode.EMPTY_NODE;return e.hash()},onComplete:t=>{if("ok"===t)return r?function syncTreeApplyTaggedListenComplete(e,t,n){const r=syncTreeQueryKeyForTag_(e,n);if(r){const n=syncTreeParseQueryKey_(r),i=n.path,o=n.queryId,s=newRelativePath(i,t);return syncTreeApplyTaggedOperation_(e,i,new ListenComplete(newOperationSourceServerTaggedQuery(o),s))}return []}(e,n._path,r):function syncTreeApplyListenComplete(e,t){return syncTreeApplyOperationToSyncPoints_(e,new ListenComplete({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t))}(e,n._path);{const r=function errorForServerCode(e,t){let n="Unknown Error";"too_big"===e?n="The data requested exceeds the maximum size that can be accessed with a single request.":"permission_denied"===e?n="Client doesn't have permission to access the desired data.":"unavailable"===e&&(n="The service is unavailable");const r=new Error(e+" at "+t._path.toString()+": "+n);return r.code=e.toUpperCase(),r}(t,n);return syncTreeRemoveEventRegistration(e,n,null,r)}}}}function syncTreeTagForQuery(e,t){const n=syncTreeMakeQueryKey_(t);return e.queryToTagMap.get(n)}function syncTreeMakeQueryKey_(e){return e._path.toString()+"$"+e._queryIdentifier}function syncTreeQueryKeyForTag_(e,t){return e.tagToQueryMap.get(t)}function syncTreeParseQueryKey_(e){const t=e.indexOf("$");return assert(-1!==t&&t<e.length-1,"Bad queryKey."),{queryId:e.substr(t+1),path:new Path(e.substr(0,t))}}function syncTreeApplyTaggedOperation_(e,t,n){const r=e.syncPointTree_.get(t);assert(r,"Missing sync point for query tag that we're tracking");return syncPointApplyOperation(r,n,writeTreeChildWrites(e.pendingWriteTree_,t),null)}function syncTreeQueryForListening_(e){return e._queryParams.loadsAllData()&&!e._queryParams.isDefault()?new(function syncTreeGetReferenceConstructor(){return assert(B,"Reference.ts has not been loaded"),B}())(e._repo,e._path):e}class ExistingValueProvider{constructor(e){this.node_=e;}getImmediateChild(e){const t=this.node_.getImmediateChild(e);return new ExistingValueProvider(t)}node(){return this.node_}}class DeferredValueProvider{constructor(e,t){this.syncTree_=e,this.path_=t;}getImmediateChild(e){const t=pathChild(this.path_,e);return new DeferredValueProvider(this.syncTree_,t)}node(){return syncTreeCalcCompleteEventCache(this.syncTree_,this.path_)}}const resolveDeferredLeafValue=function(e,t,n){return e&&"object"==typeof e?(assert(".sv"in e,"Unexpected leaf node or priority contents"),"string"==typeof e[".sv"]?resolveScalarDeferredValue(e[".sv"],t,n):"object"==typeof e[".sv"]?resolveComplexDeferredValue(e[".sv"],t):void assert(!1,"Unexpected server value: "+JSON.stringify(e,null,2))):e},resolveScalarDeferredValue=function(e,t,n){if("timestamp"===e)return n.timestamp;assert(!1,"Unexpected server value: "+e);},resolveComplexDeferredValue=function(e,t,n){e.hasOwnProperty("increment")||assert(!1,"Unexpected server value: "+JSON.stringify(e,null,2));const r=e.increment;"number"!=typeof r&&assert(!1,"Unexpected increment value: "+r);const i=t.node();if(assert(null!=i,"Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return r;const o=i.getValue();return "number"!=typeof o?r:o+r},resolveDeferredValueTree=function(e,t,n,r){return resolveDeferredValue(t,new DeferredValueProvider(n,e),r)},resolveDeferredValueSnapshot=function(e,t,n){return resolveDeferredValue(e,new ExistingValueProvider(t),n)};function resolveDeferredValue(e,t,n){const r=e.getPriority().val(),i=resolveDeferredLeafValue(r,t.getImmediateChild(".priority"),n);let o;if(e.isLeafNode()){const r=e,o=resolveDeferredLeafValue(r.getValue(),t,n);return o!==r.getValue()||i!==r.getPriority().val()?new LeafNode(o,nodeFromJSON(i)):e}{const r=e;return o=r,i!==r.getPriority().val()&&(o=o.updatePriority(new LeafNode(i))),r.forEachChild(x,((e,r)=>{const i=resolveDeferredValue(r,t.getImmediateChild(e),n);i!==r&&(o=o.updateImmediateChild(e,i));})),o}}class Tree{constructor(e="",t=null,n={children:{},childCount:0}){this.name=e,this.parent=t,this.node=n;}}function treeSubTree(e,t){let n=t instanceof Path?t:new Path(t),r=e,i=pathGetFront(n);for(;null!==i;){const e=safeGet(r.node.children,i)||{children:{},childCount:0};r=new Tree(i,r,e),n=pathPopFront(n),i=pathGetFront(n);}return r}function treeGetValue(e){return e.node.value}function treeSetValue(e,t){e.node.value=t,treeUpdateParents(e);}function treeHasChildren(e){return e.node.childCount>0}function treeForEachChild(e,t){each(e.node.children,((n,r)=>{t(new Tree(n,e,r));}));}function treeForEachDescendant(e,t,n,r){n&&!r&&t(e),treeForEachChild(e,(e=>{treeForEachDescendant(e,t,!0,r);})),n&&r&&t(e);}function treeGetPath(e){return new Path(null===e.parent?e.name:treeGetPath(e.parent)+"/"+e.name)}function treeUpdateParents(e){null!==e.parent&&function treeUpdateChild(e,t,n){const r=function treeIsEmpty(e){return void 0===treeGetValue(e)&&!treeHasChildren(e)}(n),i=contains(e.node.children,t);r&&i?(delete e.node.children[t],e.node.childCount--,treeUpdateParents(e)):r||i||(e.node.children[t]=n.node,e.node.childCount++,treeUpdateParents(e));}(e.parent,e.name,e);}const H$1=/[\[\].#$\/\u0000-\u001F\u007F]/,j=/[\[\].#$\u0000-\u001F\u007F]/,isValidKey=function(e){return "string"==typeof e&&0!==e.length&&!H$1.test(e)},isValidPathString=function(e){return "string"==typeof e&&0!==e.length&&!j.test(e)},isValidPriority=function(e){return null===e||"string"==typeof e||"number"==typeof e&&!isInvalidJSONNumber(e)||e&&"object"==typeof e&&contains(e,".sv")},validateFirebaseDataArg=function(e,t,n,r){r&&void 0===t||validateFirebaseData(errorPrefix(e,"value"),t,n);},validateFirebaseData=function(e,t,n){const r=n instanceof Path?new ValidationPath(n,e):n;if(void 0===t)throw new Error(e+"contains undefined "+validationPathToErrorString(r));if("function"==typeof t)throw new Error(e+"contains a function "+validationPathToErrorString(r)+" with contents = "+t.toString());if(isInvalidJSONNumber(t))throw new Error(e+"contains "+t.toString()+" "+validationPathToErrorString(r));if("string"==typeof t&&t.length>10485760/3&&stringLength(t)>10485760)throw new Error(e+"contains a string greater than 10485760 utf8 bytes "+validationPathToErrorString(r)+" ('"+t.substring(0,50)+"...')");if(t&&"object"==typeof t){let n=!1,i=!1;if(each(t,((t,o)=>{if(".value"===t)n=!0;else if(".priority"!==t&&".sv"!==t&&(i=!0,!isValidKey(t)))throw new Error(e+" contains an invalid key ("+t+") "+validationPathToErrorString(r)+'.  Keys must be non-empty strings and can\'t contain ".", "#", "$", "/", "[", or "]"');!function validationPathPush(e,t){e.parts_.length>0&&(e.byteLength_+=1),e.parts_.push(t),e.byteLength_+=stringLength(t),validationPathCheckValid(e);}(r,t),validateFirebaseData(e,o,r),function validationPathPop(e){const t=e.parts_.pop();e.byteLength_-=stringLength(t),e.parts_.length>0&&(e.byteLength_-=1);}(r);})),n&&i)throw new Error(e+' contains ".value" child '+validationPathToErrorString(r)+" in addition to actual children.")}},validateFirebaseMergeDataArg=function(e,t,n,r){if(r&&void 0===t)return;const i=errorPrefix(e,"values");if(!t||"object"!=typeof t||Array.isArray(t))throw new Error(i+" must be an object containing the children to replace.");const o=[];each(t,((e,t)=>{const r=new Path(e);if(validateFirebaseData(i,t,pathChild(n,r)),".priority"===pathGetBack(r)&&!isValidPriority(t))throw new Error(i+"contains an invalid value for '"+r.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");o.push(r);})),function(e,t){let n,r;for(n=0;n<t.length;n++){r=t[n];const i=pathSlice(r);for(let t=0;t<i.length;t++)if(".priority"===i[t]&&t===i.length-1);else if(!isValidKey(i[t]))throw new Error(e+"contains an invalid key ("+i[t]+") in path "+r.toString()+'. Keys must be non-empty strings and can\'t contain ".", "#", "$", "/", "[", or "]"')}t.sort(pathCompare);let i=null;for(n=0;n<t.length;n++){if(r=t[n],null!==i&&pathContains(i,r))throw new Error(e+"contains a path "+i.toString()+" that is ancestor of another path "+r.toString());i=r;}}(i,o);},validatePriority=function(e,t,n){if(!n||void 0!==t){if(isInvalidJSONNumber(t))throw new Error(errorPrefix(e,"priority")+"is "+t.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!isValidPriority(t))throw new Error(errorPrefix(e,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")}},validatePathString=function(e,t,n,r){if(!(r&&void 0===n||isValidPathString(n)))throw new Error(errorPrefix(e,t)+'was an invalid path = "'+n+'". Paths must be non-empty strings and can\'t contain ".", "#", "$", "[", or "]"')},validateWritablePath=function(e,t){if(".info"===pathGetFront(t))throw new Error(e+" failed = Can't modify data under /.info/")},validateUrl=function(e,t){const n=t.path.toString();if("string"!=typeof t.repoInfo.host||0===t.repoInfo.host.length||!isValidKey(t.repoInfo.namespace)&&"localhost"!==t.repoInfo.host.split(":")[0]||0!==n.length&&!function(e){return e&&(e=e.replace(/^\/*\.info(\/|$)/,"/")),isValidPathString(e)}(n))throw new Error(errorPrefix(e,"url")+'must be a valid firebase URL and the path can\'t contain ".", "#", "$", "[", or "]".')};class EventQueue{constructor(){this.eventLists_=[],this.recursionDepth_=0;}}function eventQueueQueueEvents(e,t){let n=null;for(let r=0;r<t.length;r++){const i=t[r],o=i.getPath();null===n||pathEquals(o,n.path)||(e.eventLists_.push(n),n=null),null===n&&(n={events:[],path:o}),n.events.push(i);}n&&e.eventLists_.push(n);}function eventQueueRaiseEventsAtPath(e,t,n){eventQueueQueueEvents(e,n),eventQueueRaiseQueuedEventsMatchingPredicate(e,(e=>pathEquals(e,t)));}function eventQueueRaiseEventsForChangedPath(e,t,n){eventQueueQueueEvents(e,n),eventQueueRaiseQueuedEventsMatchingPredicate(e,(e=>pathContains(e,t)||pathContains(t,e)));}function eventQueueRaiseQueuedEventsMatchingPredicate(e,t){e.recursionDepth_++;let n=!0;for(let r=0;r<e.eventLists_.length;r++){const i=e.eventLists_[r];if(i){t(i.path)?(eventListRaise(e.eventLists_[r]),e.eventLists_[r]=null):n=!1;}}n&&(e.eventLists_=[]),e.recursionDepth_--;}function eventListRaise(e){for(let t=0;t<e.events.length;t++){const n=e.events[t];if(null!==n){e.events[t]=null;const r=n.getEventRunner();y&&log("event: "+n.toString()),exceptionGuard(r);}}}class Repo{constructor(e,t,n,r){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=n,this.appCheckProvider_=r,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new EventQueue,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=newSparseSnapshotTree(),this.transactionQueueTree_=new Tree,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString();}toString(){return (this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function repoStart(e,t,n){if(e.stats_=statsManagerGetCollection(e.repoInfo_),e.forceRestClient_||("object"==typeof window&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0)e.server_=new ReadonlyRestClient(e.repoInfo_,((t,n,r,i)=>{repoOnDataUpdate(e,t,n,r,i);}),e.authTokenProvider_,e.appCheckProvider_),setTimeout((()=>repoOnConnectStatus(e,!0)),0);else {if(null!=n){if("object"!=typeof n)throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{stringify(n);}catch(e){throw new Error("Invalid authOverride provided: "+e)}}e.persistentConnection_=new PersistentConnection(e.repoInfo_,t,((t,n,r,i)=>{repoOnDataUpdate(e,t,n,r,i);}),(t=>{repoOnConnectStatus(e,t);}),(t=>{!function repoOnServerInfoUpdate(e,t){each(t,((t,n)=>{repoUpdateInfo(e,t,n);}));}(e,t);}),e.authTokenProvider_,e.appCheckProvider_,n),e.server_=e.persistentConnection_;}e.authTokenProvider_.addTokenChangeListener((t=>{e.server_.refreshAuthToken(t);})),e.appCheckProvider_.addTokenChangeListener((t=>{e.server_.refreshAppCheckToken(t.token);})),e.statsReporter_=function statsManagerGetOrCreateReporter(e,t){const n=e.toString();return S[n]||(S[n]=t()),S[n]}(e.repoInfo_,(()=>new StatsReporter(e.stats_,e.server_))),e.infoData_=new SnapshotHolder,e.infoSyncTree_=new SyncTree({startListening:(t,n,r,i)=>{let o=[];const s=e.infoData_.getNode(t._path);return s.isEmpty()||(o=syncTreeApplyServerOverwrite(e.infoSyncTree_,t._path,s),setTimeout((()=>{i("ok");}),0)),o},stopListening:()=>{}}),repoUpdateInfo(e,"connected",!1),e.serverSyncTree_=new SyncTree({startListening:(t,n,r,i)=>(e.server_.listen(t,r,n,((n,r)=>{const o=i(n,r);eventQueueRaiseEventsForChangedPath(e.eventQueue_,t._path,o);})),[]),stopListening:(t,n)=>{e.server_.unlisten(t,n);}});}function repoServerTime(e){const t=e.infoData_.getNode(new Path(".info/serverTimeOffset")).val()||0;return (new Date).getTime()+t}function repoGenerateServerValues(e){return (t=(t={timestamp:repoServerTime(e)})||{}).timestamp=t.timestamp||(new Date).getTime(),t;var t;}function repoOnDataUpdate(e,t,n,r,i){e.dataUpdateCount++;const o=new Path(t);n=e.interceptServerDataCallback_?e.interceptServerDataCallback_(t,n):n;let s=[];if(i)if(r){const t=map(n,(e=>nodeFromJSON(e)));s=function syncTreeApplyTaggedQueryMerge(e,t,n,r){const i=syncTreeQueryKeyForTag_(e,r);if(i){const r=syncTreeParseQueryKey_(i),o=r.path,s=r.queryId,a=newRelativePath(o,t),l=ImmutableTree.fromObject(n);return syncTreeApplyTaggedOperation_(e,o,new Merge(newOperationSourceServerTaggedQuery(s),a,l))}return []}(e.serverSyncTree_,o,t,i);}else {const t=nodeFromJSON(n);s=syncTreeApplyTaggedQueryOverwrite(e.serverSyncTree_,o,t,i);}else if(r){const t=map(n,(e=>nodeFromJSON(e)));s=function syncTreeApplyServerMerge(e,t,n){const r=ImmutableTree.fromObject(n);return syncTreeApplyOperationToSyncPoints_(e,new Merge({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t,r))}(e.serverSyncTree_,o,t);}else {const t=nodeFromJSON(n);s=syncTreeApplyServerOverwrite(e.serverSyncTree_,o,t);}let a=o;s.length>0&&(a=repoRerunTransactions(e,o)),eventQueueRaiseEventsForChangedPath(e.eventQueue_,a,s);}function repoOnConnectStatus(e,t){repoUpdateInfo(e,"connected",t),!1===t&&function repoRunOnDisconnectEvents(e){repoLog(e,"onDisconnectEvents");const t=repoGenerateServerValues(e),n=newSparseSnapshotTree();sparseSnapshotTreeForEachTree(e.onDisconnect_,newEmptyPath(),((r,i)=>{const o=resolveDeferredValueTree(r,i,e.serverSyncTree_,t);sparseSnapshotTreeRemember(n,r,o);}));let r=[];sparseSnapshotTreeForEachTree(n,newEmptyPath(),((t,n)=>{r=r.concat(syncTreeApplyServerOverwrite(e.serverSyncTree_,t,n));const i=repoAbortTransactions(e,t);repoRerunTransactions(e,i);})),e.onDisconnect_=newSparseSnapshotTree(),eventQueueRaiseEventsForChangedPath(e.eventQueue_,newEmptyPath(),r);}(e);}function repoUpdateInfo(e,t,n){const r=new Path("/.info/"+t),i=nodeFromJSON(n);e.infoData_.updateSnapshot(r,i);const o=syncTreeApplyServerOverwrite(e.infoSyncTree_,r,i);eventQueueRaiseEventsForChangedPath(e.eventQueue_,r,o);}function repoGetNextWriteId(e){return e.nextWriteId_++}function repoSetWithPriority(e,t,n,r,i){repoLog(e,"set",{path:t.toString(),value:n,priority:r});const o=repoGenerateServerValues(e),s=nodeFromJSON(n,r),a=syncTreeCalcCompleteEventCache(e.serverSyncTree_,t),l=resolveDeferredValueSnapshot(s,a,o),h=repoGetNextWriteId(e),c=syncTreeApplyUserOverwrite(e.serverSyncTree_,t,l,h,!0);eventQueueQueueEvents(e.eventQueue_,c),e.server_.put(t.toString(),s.val(!0),((n,r)=>{const o="ok"===n;o||warn("set at "+t+" failed: "+n);const s=syncTreeAckUserWrite(e.serverSyncTree_,h,!o);eventQueueRaiseEventsForChangedPath(e.eventQueue_,t,s),repoCallOnCompleteCallback(e,i,n,r);}));const d=repoAbortTransactions(e,t);repoRerunTransactions(e,d),eventQueueRaiseEventsForChangedPath(e.eventQueue_,d,[]);}function repoOnDisconnectCancel(e,t,n){e.server_.onDisconnectCancel(t.toString(),((r,i)=>{"ok"===r&&sparseSnapshotTreeForget(e.onDisconnect_,t),repoCallOnCompleteCallback(e,n,r,i);}));}function repoOnDisconnectSet(e,t,n,r){const i=nodeFromJSON(n);e.server_.onDisconnectPut(t.toString(),i.val(!0),((n,o)=>{"ok"===n&&sparseSnapshotTreeRemember(e.onDisconnect_,t,i),repoCallOnCompleteCallback(e,r,n,o);}));}function repoRemoveEventCallbackForQuery(e,t,n){let r;r=".info"===pathGetFront(t._path)?syncTreeRemoveEventRegistration(e.infoSyncTree_,t,n):syncTreeRemoveEventRegistration(e.serverSyncTree_,t,n),eventQueueRaiseEventsAtPath(e.eventQueue_,t._path,r);}function repoInterrupt(e){e.persistentConnection_&&e.persistentConnection_.interrupt("repo_interrupt");}function repoLog(e,...t){let n="";e.persistentConnection_&&(n=e.persistentConnection_.id+":"),log(n,...t);}function repoCallOnCompleteCallback(e,t,n,r){t&&exceptionGuard((()=>{if("ok"===n)t(null);else {const e=(n||"error").toUpperCase();let i=e;r&&(i+=": "+r);const o=new Error(i);o.code=e,t(o);}}));}function repoGetLatestState(e,t,n){return syncTreeCalcCompleteEventCache(e.serverSyncTree_,t,n)||ChildrenNode.EMPTY_NODE}function repoSendReadyTransactions(e,t=e.transactionQueueTree_){if(t||repoPruneCompletedTransactionsBelowNode(e,t),treeGetValue(t)){const n=repoBuildTransactionQueue(e,t);assert(n.length>0,"Sending zero length transaction queue");n.every((e=>0===e.status))&&function repoSendTransactionQueue(e,t,n){const r=n.map((e=>e.currentWriteId)),i=repoGetLatestState(e,t,r);let o=i;const s=i.hash();for(let e=0;e<n.length;e++){const r=n[e];assert(0===r.status,"tryToSendTransactionQueue_: items in queue should all be run."),r.status=1,r.retryCount++;const i=newRelativePath(t,r.path);o=o.updateChild(i,r.currentOutputSnapshotRaw);}const a=o.val(!0),l=t;e.server_.put(l.toString(),a,(r=>{repoLog(e,"transaction put response",{path:l.toString(),status:r});let i=[];if("ok"===r){const r=[];for(let t=0;t<n.length;t++)n[t].status=2,i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,n[t].currentWriteId)),n[t].onComplete&&r.push((()=>n[t].onComplete(null,!0,n[t].currentOutputSnapshotResolved))),n[t].unwatcher();repoPruneCompletedTransactionsBelowNode(e,treeSubTree(e.transactionQueueTree_,t)),repoSendReadyTransactions(e,e.transactionQueueTree_),eventQueueRaiseEventsForChangedPath(e.eventQueue_,t,i);for(let e=0;e<r.length;e++)exceptionGuard(r[e]);}else {if("datastale"===r)for(let e=0;e<n.length;e++)3===n[e].status?n[e].status=4:n[e].status=0;else {warn("transaction at "+l.toString()+" failed: "+r);for(let e=0;e<n.length;e++)n[e].status=4,n[e].abortReason=r;}repoRerunTransactions(e,t);}}),s);}(e,treeGetPath(t),n);}else treeHasChildren(t)&&treeForEachChild(t,(t=>{repoSendReadyTransactions(e,t);}));}function repoRerunTransactions(e,t){const n=repoGetAncestorTransactionNode(e,t),r=treeGetPath(n);return function repoRerunTransactionQueue(e,t,n){if(0===t.length)return;const r=[];let i=[];const o=t.filter((e=>0===e.status)).map((e=>e.currentWriteId));for(let a=0;a<t.length;a++){const l=t[a],h=newRelativePath(n,l.path);let c,d=!1;if(assert(null!==h,"rerunTransactionsUnderNode_: relativePath should not be null."),4===l.status)d=!0,c=l.abortReason,i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,l.currentWriteId,!0));else if(0===l.status)if(l.retryCount>=25)d=!0,c="maxretry",i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,l.currentWriteId,!0));else {const n=repoGetLatestState(e,l.path,o);l.currentInputSnapshot=n;const r=t[a].update(n.val());if(void 0!==r){validateFirebaseData("transaction failed: Data returned ",r,l.path);let t=nodeFromJSON(r);"object"==typeof r&&null!=r&&contains(r,".priority")||(t=t.updatePriority(n.getPriority()));const s=l.currentWriteId,a=repoGenerateServerValues(e),h=resolveDeferredValueSnapshot(t,n,a);l.currentOutputSnapshotRaw=t,l.currentOutputSnapshotResolved=h,l.currentWriteId=repoGetNextWriteId(e),o.splice(o.indexOf(s),1),i=i.concat(syncTreeApplyUserOverwrite(e.serverSyncTree_,l.path,h,l.currentWriteId,l.applyLocally)),i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,s,!0));}else d=!0,c="nodata",i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,l.currentWriteId,!0));}eventQueueRaiseEventsForChangedPath(e.eventQueue_,n,i),i=[],d&&(t[a].status=2,s=t[a].unwatcher,setTimeout(s,Math.floor(0)),t[a].onComplete&&("nodata"===c?r.push((()=>t[a].onComplete(null,!1,t[a].currentInputSnapshot))):r.push((()=>t[a].onComplete(new Error(c),!1,null)))));}var s;repoPruneCompletedTransactionsBelowNode(e,e.transactionQueueTree_);for(let e=0;e<r.length;e++)exceptionGuard(r[e]);repoSendReadyTransactions(e,e.transactionQueueTree_);}(e,repoBuildTransactionQueue(e,n),r),r}function repoGetAncestorTransactionNode(e,t){let n,r=e.transactionQueueTree_;for(n=pathGetFront(t);null!==n&&void 0===treeGetValue(r);)r=treeSubTree(r,n),n=pathGetFront(t=pathPopFront(t));return r}function repoBuildTransactionQueue(e,t){const n=[];return repoAggregateTransactionQueuesForNode(e,t,n),n.sort(((e,t)=>e.order-t.order)),n}function repoAggregateTransactionQueuesForNode(e,t,n){const r=treeGetValue(t);if(r)for(let e=0;e<r.length;e++)n.push(r[e]);treeForEachChild(t,(t=>{repoAggregateTransactionQueuesForNode(e,t,n);}));}function repoPruneCompletedTransactionsBelowNode(e,t){const n=treeGetValue(t);if(n){let e=0;for(let t=0;t<n.length;t++)2!==n[t].status&&(n[e]=n[t],e++);n.length=e,treeSetValue(t,n.length>0?n:void 0);}treeForEachChild(t,(t=>{repoPruneCompletedTransactionsBelowNode(e,t);}));}function repoAbortTransactions(e,t){const n=treeGetPath(repoGetAncestorTransactionNode(e,t)),r=treeSubTree(e.transactionQueueTree_,t);return function treeForEachAncestor(e,t,n){let r=n?e:e.parent;for(;null!==r;){if(t(r))return !0;r=r.parent;}return !1}(r,(t=>{repoAbortTransactionsOnNode(e,t);})),repoAbortTransactionsOnNode(e,r),treeForEachDescendant(r,(t=>{repoAbortTransactionsOnNode(e,t);})),n}function repoAbortTransactionsOnNode(e,t){const n=treeGetValue(t);if(n){const r=[];let i=[],o=-1;for(let t=0;t<n.length;t++)3===n[t].status||(1===n[t].status?(assert(o===t-1,"All SENT items should be at beginning of queue."),o=t,n[t].status=3,n[t].abortReason="set"):(assert(0===n[t].status,"Unexpected transaction status in abort"),n[t].unwatcher(),i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,n[t].currentWriteId,!0)),n[t].onComplete&&r.push(n[t].onComplete.bind(null,new Error("set"),!1,null))));-1===o?treeSetValue(t,void 0):n.length=o+1,eventQueueRaiseEventsForChangedPath(e.eventQueue_,treeGetPath(t),i);for(let e=0;e<r.length;e++)exceptionGuard(r[e]);}}const parseRepoInfo=function(e,t){const n=parseDatabaseURL(e),r=n.namespace;"firebase.com"===n.domain&&fatal(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),r&&"undefined"!==r||"localhost"===n.domain||fatal("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||"undefined"!=typeof window&&window.location&&window.location.protocol&&-1!==window.location.protocol.indexOf("https:")&&warn("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().");const i="ws"===n.scheme||"wss"===n.scheme;return {repoInfo:new RepoInfo(n.host,n.secure,r,i,t,"",r!==n.subdomain),path:new Path(n.pathString)}},parseDatabaseURL=function(e){let t="",n="",r="",i="",o="",s=!0,a="https",l=443;if("string"==typeof e){let h=e.indexOf("//");h>=0&&(a=e.substring(0,h-1),e=e.substring(h+2));let c=e.indexOf("/");-1===c&&(c=e.length);let d=e.indexOf("?");-1===d&&(d=e.length),t=e.substring(0,Math.min(c,d)),c<d&&(i=function decodePath(e){let t="";const n=e.split("/");for(let e=0;e<n.length;e++)if(n[e].length>0){let r=n[e];try{r=decodeURIComponent(r.replace(/\+/g," "));}catch(e){}t+="/"+r;}return t}(e.substring(c,d)));const u=function decodeQuery(e){const t={};"?"===e.charAt(0)&&(e=e.substring(1));for(const n of e.split("&")){if(0===n.length)continue;const r=n.split("=");2===r.length?t[decodeURIComponent(r[0])]=decodeURIComponent(r[1]):warn(`Invalid query segment '${n}' in query '${e}'`);}return t}(e.substring(Math.min(e.length,d)));h=t.indexOf(":"),h>=0?(s="https"===a||"wss"===a,l=parseInt(t.substring(h+1),10)):h=t.length;const p=t.slice(0,h);if("localhost"===p.toLowerCase())n="localhost";else if(p.split(".").length<=2)n=p;else {const e=t.indexOf(".");r=t.substring(0,e).toLowerCase(),n=t.substring(e+1),o=r;}"ns"in u&&(o=u.ns);}return {host:t,port:l,domain:n,subdomain:r,secure:s,scheme:a,pathString:i,namespace:o}},z="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",K=function(){let e=0;const t=[];return function(n){const r=n===e;let i;e=n;const o=new Array(8);for(i=7;i>=0;i--)o[i]=z.charAt(n%64),n=Math.floor(n/64);assert(0===n,"Cannot push at time == 0");let s=o.join("");if(r){for(i=11;i>=0&&63===t[i];i--)t[i]=0;t[i]++;}else for(i=0;i<12;i++)t[i]=Math.floor(64*Math.random());for(i=0;i<12;i++)s+=z.charAt(t[i]);return assert(20===s.length,"nextPushId: Length should be 20."),s}}();class DataEvent{constructor(e,t,n,r){this.eventType=e,this.eventRegistration=t,this.snapshot=n,this.prevName=r;}getPath(){const e=this.snapshot.ref;return "value"===this.eventType?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+stringify(this.snapshot.exportVal())}}class CancelEvent{constructor(e,t,n){this.eventRegistration=e,this.error=t,this.path=n;}getPath(){return this.path}getEventType(){return "cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}class CallbackContext{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t;}onValue(e,t){this.snapshotCallback.call(null,e,t);}onCancel(e){return assert(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return !!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||void 0!==this.snapshotCallback.userCallback&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}class OnDisconnect{constructor(e,t){this._repo=e,this._path=t;}cancel(){const e=new Deferred;return repoOnDisconnectCancel(this._repo,this._path,e.wrapCallback((()=>{}))),e.promise}remove(){validateWritablePath("OnDisconnect.remove",this._path);const e=new Deferred;return repoOnDisconnectSet(this._repo,this._path,null,e.wrapCallback((()=>{}))),e.promise}set(e){validateWritablePath("OnDisconnect.set",this._path),validateFirebaseDataArg("OnDisconnect.set",e,this._path,!1);const t=new Deferred;return repoOnDisconnectSet(this._repo,this._path,e,t.wrapCallback((()=>{}))),t.promise}setWithPriority(e,t){validateWritablePath("OnDisconnect.setWithPriority",this._path),validateFirebaseDataArg("OnDisconnect.setWithPriority",e,this._path,!1),validatePriority("OnDisconnect.setWithPriority",t,!1);const n=new Deferred;return function repoOnDisconnectSetWithPriority(e,t,n,r,i){const o=nodeFromJSON(n,r);e.server_.onDisconnectPut(t.toString(),o.val(!0),((n,r)=>{"ok"===n&&sparseSnapshotTreeRemember(e.onDisconnect_,t,o),repoCallOnCompleteCallback(0,i,n,r);}));}(this._repo,this._path,e,t,n.wrapCallback((()=>{}))),n.promise}update(e){validateWritablePath("OnDisconnect.update",this._path),validateFirebaseMergeDataArg("OnDisconnect.update",e,this._path,!1);const t=new Deferred;return function repoOnDisconnectUpdate(e,t,n,r){if(isEmpty(n))return log("onDisconnect().update() called with empty data.  Don't do anything."),void repoCallOnCompleteCallback(0,r,"ok",void 0);e.server_.onDisconnectMerge(t.toString(),n,((i,o)=>{"ok"===i&&each(n,((n,r)=>{const i=nodeFromJSON(r);sparseSnapshotTreeRemember(e.onDisconnect_,pathChild(t,n),i);})),repoCallOnCompleteCallback(0,r,i,o);}));}(this._repo,this._path,e,t.wrapCallback((()=>{}))),t.promise}}class QueryImpl{constructor(e,t,n,r){this._repo=e,this._path=t,this._queryParams=n,this._orderByCalled=r;}get key(){return pathIsEmpty(this._path)?null:pathGetBack(this._path)}get ref(){return new ReferenceImpl(this._repo,this._path)}get _queryIdentifier(){const e=queryParamsGetQueryObject(this._queryParams),t=ObjectToUniqueKey(e);return "{}"===t?"default":t}get _queryObject(){return queryParamsGetQueryObject(this._queryParams)}isEqual(e){if(!((e=getModularInstance(e))instanceof QueryImpl))return !1;const t=this._repo===e._repo,n=pathEquals(this._path,e._path),r=this._queryIdentifier===e._queryIdentifier;return t&&n&&r}toJSON(){return this.toString()}toString(){return this._repo.toString()+function pathToUrlEncodedString(e){let t="";for(let n=e.pieceNum_;n<e.pieces_.length;n++)""!==e.pieces_[n]&&(t+="/"+encodeURIComponent(String(e.pieces_[n])));return t||"/"}(this._path)}}function validateNoPreviousOrderByCall(e,t){if(!0===e._orderByCalled)throw new Error(t+": You can't combine multiple orderBy calls.")}function validateQueryEndpoints(e){let t=null,n=null;if(e.hasStart()&&(t=e.getIndexStartValue()),e.hasEnd()&&(n=e.getIndexEndValue()),e.getIndex()===b){const r="Query: When ordering by key, you may only pass one argument to startAt(), endAt(), or equalTo().",i="Query: When ordering by key, the argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() must be a string.";if(e.hasStart()){if(e.getIndexStartName()!==v)throw new Error(r);if("string"!=typeof t)throw new Error(i)}if(e.hasEnd()){if(e.getIndexEndName()!==C)throw new Error(r);if("string"!=typeof n)throw new Error(i)}}else if(e.getIndex()===x){if(null!=t&&!isValidPriority(t)||null!=n&&!isValidPriority(n))throw new Error("Query: When ordering by priority, the first argument passed to startAt(), startAfter() endAt(), endBefore(), or equalTo() must be a valid priority value (null, a number, or a string).")}else if(assert(e.getIndex()instanceof PathIndex||e.getIndex()===W$1,"unknown index type."),null!=t&&"object"==typeof t||null!=n&&"object"==typeof n)throw new Error("Query: First argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() cannot be an object.")}class ReferenceImpl extends QueryImpl{constructor(e,t){super(e,t,new QueryParams,!1);}get parent(){const e=pathParent(this._path);return null===e?null:new ReferenceImpl(this._repo,e)}get root(){let e=this;for(;null!==e.parent;)e=e.parent;return e}}class DataSnapshot{constructor(e,t,n){this._node=e,this.ref=t,this._index=n;}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const t=new Path(e),n=child(this.ref,e);return new DataSnapshot(this._node.getChild(t),n,x)}exists(){return !this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){if(this._node.isLeafNode())return !1;return !!this._node.forEachChild(this._index,((t,n)=>e(new DataSnapshot(n,child(this.ref,t),x))))}hasChild(e){const t=new Path(e);return !this._node.getChild(t).isEmpty()}hasChildren(){return !this._node.isLeafNode()&&!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function ref(e,t){return (e=getModularInstance(e))._checkNotDeleted("ref"),void 0!==t?child(e._root,t):e._root}function child(e,t){var n,r,i,o;return null===pathGetFront((e=getModularInstance(e))._path)?(n="child",r="path",o=!1,(i=t)&&(i=i.replace(/^\/*\.info(\/|$)/,"/")),validatePathString(n,r,i,o)):validatePathString("child","path",t,!1),new ReferenceImpl(e._repo,pathChild(e._path,t))}function onDisconnect(e){return e=getModularInstance(e),new OnDisconnect(e._repo,e._path)}function push(e,t){e=getModularInstance(e),validateWritablePath("push",e._path),validateFirebaseDataArg("push",t,e._path,!0);const n=repoServerTime(e._repo),r=K(n),i=child(e,r),o=child(e,r);let s;return s=null!=t?set(o,t).then((()=>o)):Promise.resolve(o),i.then=s.then.bind(s),i.catch=s.then.bind(s,void 0),i}function remove(e){return validateWritablePath("remove",e._path),set(e,null)}function set(e,t){e=getModularInstance(e),validateWritablePath("set",e._path),validateFirebaseDataArg("set",t,e._path,!1);const n=new Deferred;return repoSetWithPriority(e._repo,e._path,t,null,n.wrapCallback((()=>{}))),n.promise}function update(e,t){validateFirebaseMergeDataArg("update",t,e._path,!1);const n=new Deferred;return function repoUpdate(e,t,n,r){repoLog(e,"update",{path:t.toString(),value:n});let i=!0;const o=repoGenerateServerValues(e),s={};if(each(n,((n,r)=>{i=!1,s[n]=resolveDeferredValueTree(pathChild(t,n),nodeFromJSON(r),e.serverSyncTree_,o);})),i)log("update() called with empty data.  Don't do anything."),repoCallOnCompleteCallback(0,r,"ok",void 0);else {const i=repoGetNextWriteId(e),o=syncTreeApplyUserMerge(e.serverSyncTree_,t,s,i);eventQueueQueueEvents(e.eventQueue_,o),e.server_.merge(t.toString(),n,((n,o)=>{const s="ok"===n;s||warn("update at "+t+" failed: "+n);const a=syncTreeAckUserWrite(e.serverSyncTree_,i,!s),l=a.length>0?repoRerunTransactions(e,t):t;eventQueueRaiseEventsForChangedPath(e.eventQueue_,l,a),repoCallOnCompleteCallback(0,r,n,o);})),each(n,(n=>{const r=repoAbortTransactions(e,pathChild(t,n));repoRerunTransactions(e,r);})),eventQueueRaiseEventsForChangedPath(e.eventQueue_,t,[]);}}(e._repo,e._path,t,n.wrapCallback((()=>{}))),n.promise}function get(e){e=getModularInstance(e);const t=new CallbackContext((()=>{})),n=new ValueEventRegistration(t);return function repoGetValue(e,t,n){const r=syncTreeGetServerValue(e.serverSyncTree_,t);return null!=r?Promise.resolve(r):e.server_.get(t).then((r=>{const i=nodeFromJSON(r).withIndex(t._queryParams.getIndex());let o;if(syncTreeAddEventRegistration(e.serverSyncTree_,t,n,!0),t._queryParams.loadsAllData())o=syncTreeApplyServerOverwrite(e.serverSyncTree_,t._path,i);else {const n=syncTreeTagForQuery(e.serverSyncTree_,t);o=syncTreeApplyTaggedQueryOverwrite(e.serverSyncTree_,t._path,i,n);}return eventQueueRaiseEventsForChangedPath(e.eventQueue_,t._path,o),syncTreeRemoveEventRegistration(e.serverSyncTree_,t,n,null,!0),i}),(n=>(repoLog(e,"get for query "+stringify(t)+" failed: "+n),Promise.reject(new Error(n)))))}(e._repo,e,n).then((t=>new DataSnapshot(t,new ReferenceImpl(e._repo,e._path),e._queryParams.getIndex())))}class ValueEventRegistration{constructor(e){this.callbackContext=e;}respondsTo(e){return "value"===e}createEvent(e,t){const n=t._queryParams.getIndex();return new DataEvent("value",this,new DataSnapshot(e.snapshotNode,new ReferenceImpl(t._repo,t._path),n))}getEventRunner(e){return "cancel"===e.getEventType()?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new CancelEvent(this,e,t):null}matches(e){return e instanceof ValueEventRegistration&&(!e.callbackContext||!this.callbackContext||e.callbackContext.matches(this.callbackContext))}hasAnyCallback(){return null!==this.callbackContext}}class ChildEventRegistration{constructor(e,t){this.eventType=e,this.callbackContext=t;}respondsTo(e){let t="children_added"===e?"child_added":e;return t="children_removed"===t?"child_removed":t,this.eventType===t}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new CancelEvent(this,e,t):null}createEvent(e,t){assert(null!=e.childName,"Child events should have a childName.");const n=child(new ReferenceImpl(t._repo,t._path),e.childName),r=t._queryParams.getIndex();return new DataEvent(e.type,this,new DataSnapshot(e.snapshotNode,n,r),e.prevName)}getEventRunner(e){return "cancel"===e.getEventType()?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,e.prevName)}matches(e){return e instanceof ChildEventRegistration&&(this.eventType===e.eventType&&(!this.callbackContext||!e.callbackContext||this.callbackContext.matches(e.callbackContext)))}hasAnyCallback(){return !!this.callbackContext}}function addEventListener(e,t,n,r,i){let o;if("object"==typeof r&&(o=void 0,i=r),"function"==typeof r&&(o=r),i&&i.onlyOnce){const t=n,onceCallback=(n,r)=>{repoRemoveEventCallbackForQuery(e._repo,e,a),t(n,r);};onceCallback.userCallback=n.userCallback,onceCallback.context=n.context,n=onceCallback;}const s=new CallbackContext(n,o||void 0),a="value"===t?new ValueEventRegistration(s):new ChildEventRegistration(t,s);return function repoAddEventCallbackForQuery(e,t,n){let r;r=".info"===pathGetFront(t._path)?syncTreeAddEventRegistration(e.infoSyncTree_,t,n):syncTreeAddEventRegistration(e.serverSyncTree_,t,n),eventQueueRaiseEventsAtPath(e.eventQueue_,t._path,r);}(e._repo,e,a),()=>repoRemoveEventCallbackForQuery(e._repo,e,a)}function onValue(e,t,n,r){return addEventListener(e,"value",t,n,r)}class QueryConstraint{}class QueryLimitToLastConstraint extends QueryConstraint{constructor(e){super(),this._limit=e;}_apply(e){if(e._queryParams.hasLimit())throw new Error("limitToLast: Limit was already set (by another call to limitToFirst or limitToLast).");return new QueryImpl(e._repo,e._path,function queryParamsLimitToLast(e,t){const n=e.copy();return n.limitSet_=!0,n.limit_=t,n.viewFrom_="r",n}(e._queryParams,this._limit),e._orderByCalled)}}function limitToLast(e){if("number"!=typeof e||Math.floor(e)!==e||e<=0)throw new Error("limitToLast: First argument must be a positive integer.");return new QueryLimitToLastConstraint(e)}class QueryOrderByKeyConstraint extends QueryConstraint{_apply(e){validateNoPreviousOrderByCall(e,"orderByKey");const t=queryParamsOrderBy(e._queryParams,b);return validateQueryEndpoints(t),new QueryImpl(e._repo,e._path,t,!0)}}function orderByKey(){return new QueryOrderByKeyConstraint}function query(e,...t){let n=getModularInstance(e);for(const e of t)n=e._apply(n);return n}!function syncPointSetReferenceConstructor(e){assert(!U,"__referenceConstructor has already been defined"),U=e;}(ReferenceImpl),function syncTreeSetReferenceConstructor(e){assert(!B,"__referenceConstructor has already been defined"),B=e;}(ReferenceImpl);const Y={};let $=!1;function repoManagerDatabaseFromApp(e,t,n,r,i){let o=r||e.options.databaseURL;void 0===o&&(e.options.projectId||fatal("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),log("Using default host for project ",e.options.projectId),o=`${e.options.projectId}-default-rtdb.firebaseio.com`);let s,a,l=parseRepoInfo(o,i),h=l.repoInfo;"undefined"!=typeof process&&process.env&&(a=process.env.FIREBASE_DATABASE_EMULATOR_HOST),a?(s=!0,o=`http://${a}?ns=${h.namespace}`,l=parseRepoInfo(o,i),h=l.repoInfo):s=!l.repoInfo.secure;const c=i&&s?new EmulatorTokenProvider(EmulatorTokenProvider.OWNER):new FirebaseAuthTokenProvider(e.name,e.options,t);validateUrl("Invalid Firebase Database URL",l),pathIsEmpty(l.path)||fatal("Database URL must point to the root of a Firebase Database (not including a child path).");const d=function repoManagerCreateRepo(e,t,n,r){let i=Y[t.name];i||(i={},Y[t.name]=i);let o=i[e.toURLString()];o&&fatal("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call.");return o=new Repo(e,$,n,r),i[e.toURLString()]=o,o}(h,e,c,new AppCheckTokenProvider(e.name,n));return new Database(d,e)}class Database{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1;}get _repo(){return this._instanceStarted||(repoStart(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new ReferenceImpl(this._repo,newEmptyPath())),this._rootInternal}_delete(){return null!==this._rootInternal&&(!function repoManagerDeleteRepo(e,t){const n=Y[t];n&&n[e.key]===e||fatal(`Database ${t}(${e.repoInfo_}) has already been deleted.`),repoInterrupt(e),delete n[e.key];}(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){null===this._rootInternal&&fatal("Cannot call "+e+" on a deleted database.");}}function getDatabase(t=getApp(),n){const r=_getProvider(t,"database").getImmediate({identifier:n});if(!r._instanceStarted){const e=getDefaultEmulatorHostnameAndPort("database");e&&connectDatabaseEmulator(r,...e);}return r}function connectDatabaseEmulator(e,t,n,r={}){(e=getModularInstance(e))._checkNotDeleted("useEmulator"),e._instanceStarted&&fatal("Cannot call useEmulator() after instance has already been initialized.");const i=e._repoInternal;let o;if(i.repoInfo_.nodeAdmin)r.mockUserToken&&fatal('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new EmulatorTokenProvider(EmulatorTokenProvider.OWNER);else if(r.mockUserToken){const t="string"==typeof r.mockUserToken?r.mockUserToken:function createMockUserToken(e,t){if(e.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n=t||"demo-project",r=e.iat||0,i=e.sub||e.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${n}`,aud:n,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},e);return [base64urlEncodeWithoutPadding(JSON.stringify({alg:"none",type:"JWT"})),base64urlEncodeWithoutPadding(JSON.stringify(o)),""].join(".")}(r.mockUserToken,e.app.options.projectId);o=new EmulatorTokenProvider(t);}!function repoManagerApplyEmulatorSettings(e,t,n,r){e.repoInfo_=new RepoInfo(`${t}:${n}`,!1,e.repoInfo_.namespace,e.repoInfo_.webSocketOnly,e.repoInfo_.nodeAdmin,e.repoInfo_.persistenceKey,e.repoInfo_.includeNamespaceInQueryParams,!0),r&&(e.authTokenProvider_=r);}(i,t,n,o);}function goOffline(e){(e=getModularInstance(e))._checkNotDeleted("goOffline"),repoInterrupt(e._repo);}function goOnline(e){(e=getModularInstance(e))._checkNotDeleted("goOnline"),function repoResume(e){e.persistentConnection_&&e.persistentConnection_.resume("repo_interrupt");}(e._repo);}function increment(e){return {".sv":{increment:e}}}class TransactionResult{constructor(e,t){this.committed=e,this.snapshot=t;}toJSON(){return {committed:this.committed,snapshot:this.snapshot.toJSON()}}}function runTransaction(e,t,n){var r;if(e=getModularInstance(e),validateWritablePath("Reference.transaction",e._path),".length"===e.key||".keys"===e.key)throw "Reference.transaction failed: "+e.key+" is a read-only object.";const i=null===(r=null==n?void 0:n.applyLocally)||void 0===r||r,o=new Deferred,s=onValue(e,(()=>{}));return function repoStartTransaction(e,t,n,r,i,o){repoLog(e,"transaction on "+t);const s={path:t,update:n,onComplete:r,status:null,order:f(),applyLocally:o,retryCount:0,unwatcher:i,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},a=repoGetLatestState(e,t,void 0);s.currentInputSnapshot=a;const l=s.update(a.val());if(void 0===l)s.unwatcher(),s.currentOutputSnapshotRaw=null,s.currentOutputSnapshotResolved=null,s.onComplete&&s.onComplete(null,!1,s.currentInputSnapshot);else {validateFirebaseData("transaction failed: Data returned ",l,s.path),s.status=0;const n=treeSubTree(e.transactionQueueTree_,t),r=treeGetValue(n)||[];let i;r.push(s),treeSetValue(n,r),"object"==typeof l&&null!==l&&contains(l,".priority")?(i=safeGet(l,".priority"),assert(isValidPriority(i),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):i=(syncTreeCalcCompleteEventCache(e.serverSyncTree_,t)||ChildrenNode.EMPTY_NODE).getPriority().val();const o=repoGenerateServerValues(e),h=nodeFromJSON(l,i),c=resolveDeferredValueSnapshot(h,a,o);s.currentOutputSnapshotRaw=h,s.currentOutputSnapshotResolved=c,s.currentWriteId=repoGetNextWriteId(e);const d=syncTreeApplyUserOverwrite(e.serverSyncTree_,t,c,s.currentWriteId,s.applyLocally);eventQueueRaiseEventsForChangedPath(e.eventQueue_,t,d),repoSendReadyTransactions(e,e.transactionQueueTree_);}}(e._repo,e._path,t,((t,n,r)=>{let i=null;t?o.reject(t):(i=new DataSnapshot(r,new ReferenceImpl(e._repo,e._path),x),o.resolve(new TransactionResult(n,i)));}),s,i),o.promise}PersistentConnection.prototype.simpleListen=function(e,t){this.sendRequest("q",{p:e},t);},PersistentConnection.prototype.echo=function(e,t){this.sendRequest("echo",{d:e},t);};!function registerDatabase(e){setSDKVersion(SDK_VERSION),_registerComponent(new Component("database",((e,{instanceIdentifier:t})=>repoManagerDatabaseFromApp(e.getProvider("app").getImmediate(),e.getProvider("auth-internal"),e.getProvider("app-check-internal"),t)),"PUBLIC").setMultipleInstances(!0)),registerVersion(d,"1.0.2",e),registerVersion(d,"1.0.2","esm2017");}();

    const normalized = value => value.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'_').replace(/[^a-z0-9_-]/g,'');
    const roundId = cfg => cfg.reset_token || 'inicial';

    // El texto de la interfaz en español es la clave. Los datos del clan se muestran tal como se escribieron.
    const messages = {
      "Idioma": ["Language", "语言"],
      "Cancelar": ["Cancel","取消"],
      "Continuar": ["Continue","继续"],
      "Código del clan": ["Clan code","公会代码"],
      "La página se actualizará automáticamente cuando esté lista.": ["The page will refresh when the arena is ready.","维护结束后页面将自动刷新。"],
      "Estamos haciendo unos ajustes. Volvemos en un rato.": ["We’re making a few adjustments. See you soon!","我们正在进行维护，稍后见！"],
      "EN MANTENIMIENTO": ["UNDER MAINTENANCE","维护中"],
      "Si no perteneces al clan, por favor no votes.": ["Voting is for clan members only.","仅限公会成员投票。"],
      "🔒 Tu PIN protege tu identidad. No lo compartas.": ["🔒 Keep your PIN private to protect your account.","🔒 请妥善保管 PIN 码，切勿告诉他人。"],
      "← Volver": ["← Back","← 返回"],
      "Crear PIN y entrar": ["Create PIN & sign in","设置 PIN 码并登录"],
      "Mostrar u ocultar PIN": ["Show or hide PIN","显示或隐藏 PIN 码"],
      "Confirmá tu PIN": ["Confirm your PIN","确认 PIN 码"],
      "Nuevo PIN": ["New PIN","新 PIN 码"],
      "para proteger tu cuenta.": ["to protect your account.","来保护账号。"],
      "4-8 dígitos": ["4–8 digits","4 至 8 位数字"],
      "Elegí un PIN de": ["Choose a PIN with","请设置"],
      "Entrar": ["Sign in","登录"],
      "PIN de jugador": ["Player PIN","玩家 PIN 码"],
      ".": [".","。"],
      "Ingresá tu PIN para": ["Enter the PIN for","请输入以下玩家的 PIN 码"],
      "Tu nombre de jugador": ["Your player name","你的游戏昵称"],
      "para votar.": ["to vote.","即可投票。"],
      "nombre de jugador": ["player name","游戏昵称"],
      "Ingresá tu": ["Enter your","输入你的"],
      "Ingresá al clan": ["Join the arena","登录公会"],
      "Cerrar": ["Close","关闭"],
      "Ingresar al clan": ["Sign in to the clan","登录公会"],
      "Aplicar tema": ["Apply theme","应用主题"],
      "Oscuridad": ["Darkness","暗"],
      "Luz": ["Light","光"],
      "Madera": ["Wood","木"],
      "Agua": ["Water","水"],
      "Fuego": ["Fire","火"],
      "Original AXN": ["Original AXN","AXN 原版"],
      "Paleta del clan": ["Clan palette","公会配色"],
      "Clara": ["Light","浅色"],
      "Oscura": ["Dark","深色"],
      "Apariencia": ["Appearance","外观"],
      "Pausar ambiente": ["Pause effects","暂停特效"],
      "Cerrar selector de tema": ["Close theme picker","关闭主题选择器"],
      "Tema de la arena": ["Arena theme","竞技场主题"],
      "Preparando...": ["Getting ready…","准备中…"],
      "🎲 DESEMPATE POR DADOS 🎲": ["🎲 DICE TIEBREAK 🎲","🎲 掷骰决胜 🎲"],
      "Confirmar predicción": ["Confirm prediction","确认预测"],
      "Buscar personaje...": ["Search characters…","搜索角色…"],
      "Hacé una predicción por ronda. Cada acierto te da Oráculo (+10 PA). Cada tres aciertos seguidos ganás también Triple visión (+15 PA).": ["Make one prediction per round. Each correct pick earns Oracle (+10 PA). Every three in a row also earn Triple Vision (+15 PA).","每轮可预测一次。每次猜中可获得「先知」勋章（+10 PA），每连续猜中三次还可获得「三重预见」勋章（+15 PA）。"],
      "Cerrar predicción": ["Close prediction","关闭预测窗口"],
      "Predecir ganador": ["Predict the winner","预测冠军"],
      "Oráculo": ["Oracle","先知"],
      "Guardar PIN": ["Save PIN","保存 PIN 码"],
      "Confirmá nuevo PIN": ["Confirm new PIN","确认新 PIN 码"],
      "PIN actual": ["Current PIN","当前 PIN 码"],
      "Ingresá tu PIN actual y elegí uno nuevo.": ["Enter your current PIN and choose a new one.","输入当前 PIN 码并设置新 PIN 码。"],
      "🔐 Cambiar PIN": ["🔐 Change PIN","🔐 修改 PIN 码"],
      "Cambiar PIN": ["Change PIN","修改 PIN 码"],
      "Sí, cambiar": ["Switch account","确认切换"],
      "Actualmente estás como \"—\". Al cambiar, podrás ingresar con otro nombre. Tu voto y predicción (si ya hiciste) quedan registrados en el sistema. ¿Continuar?": ["Switch accounts? Your vote and prediction will stay on record.","要切换账号吗？你的投票和预测记录将会保留。"],
      "⇄ Cambiar de usuario": ["⇄ Switch account","⇄ 切换账号"],
      "Cambiar usuario": ["Switch account","切换账号"],
      "Sí, votar": ["Confirm vote","确认投票"],
      "¿Confirmas tu voto? Solo se puede votar una vez.": ["Confirm your vote? You get one vote per round.","确认投票吗？每轮只能投一票。"],
      "Confirmar voto": ["Confirm vote","确认投票"],
      "Siguiente": ["Next","下一张"],
      "Anterior": ["Previous","上一张"],
      "Cerrar ilustración": ["Close artwork","关闭原画"],
      "Ilustración del campeón": ["Champion artwork","角色原画"],
      "Las victorias del clan aparecerán aquí.": ["Clan victories will appear here.","历届冠军将在这里展示。"],
      "Salón de la fama": ["Hall of Fame","荣誉殿堂"],
      "Nadie está en la Sala de Espera.": ["No champions are on cooldown.","目前没有角色处于冷却期。"],
      "Un campeón en espera gana la ronda si reúne el apoyo de la mitad del clan. Tu rescate consume tu voto.": ["A champion on cooldown wins if half the clan backs them. A rescue uses your vote.","冷却中的角色获得至少半数公会成员的支持即可获胜。救援会消耗本轮选票。"],
      "Sala de rescate": ["Rescue room","救援室"],
      "COOLDOWN": ["COOLDOWN","冷却中"],
      "Votar": ["Vote","投票"],
      "No encontramos campeones. Probá con otro nombre.": ["No champions found. Try another name.","找不到角色，请试试其他名字。"],
      "Buscar un campeón…": ["Search champions…","搜索角色…"],
      "Buscar campeón": ["Search champions","搜索角色"],
      "45 personajes": ["45 characters","45 位角色"],
      "Campeones": ["Champions","候选角色"],
      "⇄ Cambiar usuario": ["⇄ Switch account","⇄ 切换账号"],
      "🏅 Mis medallas": ["🏅 My medals","🏅 我的勋章"],
      "Votando como": ["Voting as","当前玩家"],
      "Identidad descubierta": ["Identity revealed","身份揭晓"],
      "Confirmar respuesta": ["Confirm guess","确认答案"],
      "¿A quién reconocés?": ["Who do you recognize?","你认出谁了？"],
      "Dar un lengüetazo": ["Give it a lick","舔一下"],
      "Reintentar conexión": ["Reconnect","重新连接"],
      "Ingresar para jugar": ["Sign in to play","登录后挑战"],
      "0 % limpio": ["0% cleared","已清除 0%"],
      "0 pasadas": ["0 licks","已舔 0 次"],
      "Retrato cubierto de glaseado blanco": ["Portrait behind a white glaze","被白色涂层遮住的立绘"],
      "Cerrar misterio": ["Close mystery","关闭神秘吉祥物挑战"],
      "¿Quién está en la sombra?": ["Who’s in the shadows?","藏在暗处的是谁？"],
      "Misterio de la ronda": ["Mystery Mascot","神秘吉祥物"],
      "Una vez por ronda": ["Once per round","每轮一次"],
      "Jugar al misterio": ["Play now","开始挑战"],
      "Huele a CUM~... ¿Adivinás quién es?": ["Smells like CUM~... Who could it be?","闻起来像精液呢～猜猜是谁？"],
      "Desafío de ronda": ["Round challenge","本轮挑战"],
      "📊 Ver resumen": ["📊 Show results","📊 查看结果"],
      "📸 Compartir resumen completo": ["📸 Share full results","📸 分享完整结果"],
      "📊 Resultados finales": ["📊 Final results","📊 最终结果"],
      "Ocultar resumen": ["Hide results","收起结果"],
      "Podés recorrer los retratos. Para votar, abrí este archivo en un navegador con JavaScript activado.": ["You can browse the artwork. To vote, open this file in a browser with JavaScript enabled.","你可以浏览立绘。如需投票，请用启用 JavaScript 的浏览器打开此文件。"],
      "Participación pendiente": ["Waiting for player count","正在获取参与人数"],
      "Sincronizando…": ["Syncing…","同步中…"],
      "Estado de la ronda": ["Round status","本轮状态"],
      "⇄ Cambiar": ["⇄ Switch","⇄ 切换"],
      "Cambiar de usuario": ["Switch account","切换账号"],
      "Votando como:": ["Voting as","当前玩家"],
      "Logro secreto desbloqueado": ["Secret achievement unlocked","隐藏成就已解锁"],
      "Siguiente portada": ["Next cover","下一组封面"],
      "Pausar portada": ["Pause slideshow","暂停轮播"],
      "Ver campeones": ["View champions","查看候选角色"],
      "Elegí la próxima mascota del clan.": ["Choose the clan’s next mascot.","选出公会的下一位吉祥物。"],
      "CAMPEÓN.": ["CHAMPION.","投上一票"],
      "VOTÁ POR TU": ["VOTE FOR YOUR","为你的冠军"],
      "Mi perfil": ["My profile","我的资料"],
      "Ingresar": ["Sign in","登录"],
      "Tema": ["Theme","主题"],
      "Instalar app": ["Install app","安装应用"],
      "WOOFIA XXL · Arena del clan": ["WOOFIA XXL · Clan Arena","WOOFIA XXL · 公会竞技场"],
      "Este usuario ya tiene PIN. Volvé e ingresá con tu clave.": ["This account already has a PIN. Go back and sign in.","该账号已设置 PIN 码，请返回登录。"],
      "El PIN actual cambió. Volvé a ingresar.": ["Your PIN changed. Sign in again.","PIN 码已更改，请重新登录。"],
      "El nombre debe tener al menos 2 caracteres.": ["Use at least 2 characters for your name.","昵称至少需要 2 个字符。"],
      "El nombre contiene caracteres no válidos.": ["Use at least two Latin letters, numbers, hyphens or underscores.","昵称至少要包含两个拉丁字母、数字、连字符或下划线。"],
      "Necesitás conexión con la ronda para ingresar.": ["Connect to the round to sign in.","请连接到本轮活动后再登录。"],
      "Verificando...": ["Checking…","验证中…"],
      "Bienvenido de vuelta, <strong>": ["Welcome back, <strong>","欢迎回来，<strong>"],
      "</strong>. Por seguridad, ahora necesitás <strong>crear un PIN</strong> (4-8 dígitos) para proteger tu cuenta.": ["</strong>. Please <strong>create a 4–8 digit PIN</strong> to protect your account.","</strong>。请<strong>设置 4 至 8 位数字的 PIN 码</strong>来保护账号。"],
      "¡Hola, <strong>": ["Hi, <strong>","你好，<strong>"],
      "</strong>! Elegí un <strong>PIN de 4-8 dígitos</strong> para proteger tu cuenta y votar.": ["</strong>! Choose a <strong>4–8 digit PIN</strong> to secure your account and vote.","</strong>！请设置<strong>4 至 8 位数字的 PIN 码</strong>来保护账号并参与投票。"],
      "Error:": ["Error —","出错了"],
      "El PIN debe tener entre 4 y 8 dígitos numéricos.": ["Use 4–8 digits for your PIN.","PIN 码应为 4 至 8 位数字。"],
      "PIN incorrecto.": ["Incorrect PIN.","PIN 码错误。"],
      "Los PINs no coinciden.": ["The PINs don’t match.","两次输入的 PIN 码不一致。"],
      "Creando...": ["Creating account…","正在创建账号…"],
      "Bienvenido,": ["Welcome,","欢迎，"],
      ". Ya votaste — podés ver la votación pero no votar de nuevo.": [". Your vote is in. You can still browse the arena.","。你已投票，可以继续浏览竞技场。"],
      "¡Bienvenido,": ["Welcome,","欢迎，"],
      "Sesión cerrada. Ingresa el nuevo usuario.": ["Signed out. Enter another player name.","已退出登录。请输入其他玩家昵称。"],
      "usuario actual": ["current player","当前玩家"],
      "Actualmente estás como \"": ["You’re signed in as “","当前登录的玩家是“"],
      "\". Al cambiar, podrás ingresar con otro nombre. Tu voto y predicción (si ya hiciste) quedan registrados en el sistema. ¿Continuar?": ["”. Switch accounts? Your vote and prediction will stay on record.","”。确定切换账号吗？投票和预测记录将会保留。"],
      "No se pudo consultar el PIN.": ["Couldn’t check your PIN.","无法验证 PIN 码。"],
      "🔐 Crear PIN": ["🔐 Create PIN","🔐 设置 PIN 码"],
      "Aún no tenés PIN. Elegí uno para proteger tu cuenta.": ["Choose a PIN to protect your account.","请设置 PIN 码来保护账号。"],
      "PIN actual inválido (4-8 dígitos numéricos).": ["Enter your current PIN using 4–8 digits.","当前 PIN 码应为 4 至 8 位数字。"],
      "PIN actual incorrecto.": ["Incorrect current PIN.","当前 PIN 码错误。"],
      "El nuevo PIN debe tener entre 4 y 8 dígitos numéricos.": ["Use 4–8 digits for your new PIN.","新 PIN 码应为 4 至 8 位数字。"],
      "Los PINs nuevos no coinciden.": ["The new PINs don’t match.","两次输入的新 PIN 码不一致。"],
      "Guardando...": ["Saving…","保存中…"],
      "🔐 PIN actualizado.": ["🔐 PIN updated.","🔐 PIN 码已更新。"],
      "🔐 PIN creado correctamente.": ["🔐 PIN created.","🔐 PIN 码已设置。"],
      "Ampliar": ["Enlarge","放大"],
      "Ronda cerrada": ["Round closed","本轮已结束"],
      "Ya usaste tu voto en rescate": ["Used for rescue","已用于救援"],
      "✓ Tu voto": ["✓ Your vote","✓ 你的选择"],
      "Ya votaste por otro": ["Voted elsewhere","已投给其他角色"],
      "<div class=\"cd-empty\">Nadie está en la Sala de Espera.</div>": ["<div class=\"cd-empty\">No champions are on cooldown.</div>","<div class=\"cd-empty\">目前没有角色处于冷却期。</div>"],
      "Rescatar": ["Rescue","救援"],
      "✓ Tu rescate": ["✓ Your rescue","✓ 你已救援"],
      "Ya usaste tu rescate": ["Rescue used","已使用救援"],
      "Ya usaste tu voto": ["Vote used","本轮已投票"],
      "⏳ 0d 0h 0m 0s": ["⏳ 0d 0h 0m 0s","⏳ 0天 0时 0分 0秒"],
      "¿Confirmas tu voto por \"": ["Vote for “","确定投给“"],
      "\"? Solo se puede votar una vez. Si votas aquí, ya no podrás rescatar a nadie.": ["”? This uses your only vote this round, including your chance to rescue.","”吗？每轮仅有一票，投票后将无法救援其他角色。"],
      "¿Usar tu voto de rescate en \"": ["Use your vote to rescue “","确定救援“"],
      "\"? El rescate usa tu único voto de la ronda.": ["”? You have one vote per round.","”吗？救援会消耗本轮唯一的选票。"],
      "🔥 Sí, rescatar": ["🔥 Confirm rescue","🔥 确认救援"],
      "Voto registrado": ["Vote recorded","投票成功"],
      "Rescate registrado": ["Rescue recorded","救援成功"],
      "Predicción guardada": ["Prediction saved","预测已保存"],
      "Debes ingresar con tu usuario y PIN para votar.": ["Sign in with your player name and PIN to vote.","请使用昵称和 PIN 码登录后再投票。"],
      "La votación ya está cerrada.": ["Voting has closed.","投票已结束。"],
      "Ya usaste tu voto en rescate.": ["You used your vote for a rescue.","你已将选票用于救援。"],
      "Ese personaje está en cooldown.": ["That champion is on cooldown.","该角色仍在冷却中。"],
      "🔧 MODO PRUEBAS LOCAL — el mantenimiento sigue activo para los demás usuarios": ["🔧 Local preview — maintenance is still on for other players","🔧 本地预览中，其他玩家仍处于维护模式"],
      "La ronda todavía no respondió. Podés explorar la galería o volver a intentarlo.": ["No response yet. Browse the gallery or try again.","本轮暂未响应。你可以先浏览立绘或重试。"],
      "Todavía no hay una ronda configurada.": ["No round has been set up yet.","尚未设置本轮活动。"],
      "Empezó una nueva ronda.": ["A new round has started.","新一轮开始了。"],
      "Firebase no permitió leer la ronda. Revisá el acceso a la base de datos.": ["Couldn’t load this round. Check database permissions.","无法载入本轮数据，请检查数据库权限。"],
      "Participación sin sincronizar": ["Player count unavailable","参与人数暂不可用"],
      "Consultando participación…": ["Checking player count…","正在获取参与人数…"],
      "de": ["of","/"],
      "participantes": ["players","人参与"],
      "Todavía no hay victorias registradas.": ["No wins recorded yet.","暂无获胜记录。"],
      "<span class=\"chart-badge resc\">🔥 GANADOR</span>": ["<span class=\"chart-badge resc\">🔥 WINNER</span>","<span class=\"chart-badge resc\">🔥 冠军</span>"],
      "<span class=\"chart-badge\">👑 GANADOR</span>": ["<span class=\"chart-badge\">👑 WINNER</span>","<span class=\"chart-badge\">👑 冠军</span>"],
      "<span class=\"chart-badge tie\">⚖️ EMPATE</span>": ["<span class=\"chart-badge tie\">⚖️ TIE</span>","<span class=\"chart-badge tie\">⚖️ 平票</span>"],
      "No se pudo generar la imagen": ["Couldn’t create the image","无法生成图片"],
      "Compartido con éxito 📸": ["Shared successfully 📸","分享成功 📸"],
      "¡Imagen descargada! 📸": ["Image downloaded! 📸","图片已下载！📸"],
      "Preparando imagen…": ["Preparing image…","正在生成图片…"],
      "GANADOR POR RESCATE": ["RESCUE WINNER","救援获胜"],
      "GANADOR POR DESEMPATE": ["TIEBREAK WINNER","加赛获胜"],
      "GANADOR DE LA RONDA": ["ROUND WINNER","本轮冠军"],
      "Campeón de WOOFIA XXL": ["WOOFIA XXL Champion","WOOFIA XXL 冠军"],
      "ganó la ronda.": ["won this round.","赢得了本轮比赛。"],
      "No se pudo exportar la imagen.": ["Couldn’t export the image.","无法导出图片。"],
      "⏳ Generando...": ["⏳ Generating…","⏳ 生成中…"],
      "No hay datos": ["No data","暂无数据"],
      "📊 RESULTADOS FINALES": ["📊 FINAL RESULTS","📊 最终结果"],
      "🔥 Ganador:": ["🔥 Rescue winner","🔥 救援冠军"],
      "🎲 Ganador por dados:": ["🎲 Tiebreak winner","🎲 掷骰冠军"],
      "🏆 Ganador:": ["🏆 Winner","🏆 冠军"],
      "Votación cerrada": ["Voting closed","投票已结束"],
      "Resultados de WOOFIA XXL": ["WOOFIA XXL Results","WOOFIA XXL 投票结果"],
      "Resumen de la votación": ["Voting summary","投票汇总"],
      "No se pudo generar el resumen:": ["Couldn’t generate results —","无法生成结果"],
      "error desconocido": ["unknown error","未知错误"],
      "Debes ingresar con tu usuario y PIN para poder predecir.": ["Sign in with your player name and PIN to make a prediction.","请使用昵称和 PIN 码登录后再预测。"],
      "La votación ya está cerrada. No puedes predecir.": ["Voting has closed. Predictions are locked.","投票已结束，预测已锁定。"],
      "Ya predijiste en esta ronda.": ["You’ve already made a prediction this round.","你已在本轮做出预测。"],
      "Guardando…": ["Saving…","保存中…"],
      "Ingresá para elegir": ["Sign in to pick","登录后预测"],
      "¡Acertaste!": ["You got it!","猜对了！"],
      "Sin acierto": ["Missed it","未猜中"],
      "Registrada": ["Saved","已记录"],
      "Tu predicción": ["Your prediction","你的预测"],
      "Líder": ["Leader","会长"],
      "Líder del clan": ["Clan leader","公会会长"],
      "Sublíder": ["Deputy","副会长"],
      "Sublíder del clan": ["Deputy clan leader","公会副会长"],
      "Primer voto": ["First vote","首票"],
      "Rescatista (": ["Rescuer (","救援者（"],
      "El que más rescates ha emitido": ["Most rescues made","累计救援次数最多"],
      "Oráculo x": ["Oracle ×","先知 ×"],
      "Logro secreto del misterio": ["Secret mystery achievement","神秘吉祥物隐藏成就"],
      "Ronda": ["Round","第"],
      "Tirando dados...": ["Rolling the dice…","掷骰中…"],
      "gana la ronda!": ["wins the round!","赢得本轮！"],
      "Empate en tirada:": ["Tied roll —","掷骰平局"],
      ". Nueva ronda...": [". Rolling again…","。再次掷骰…"],
      "🎲 RESULTADO FINAL 🎲": ["🎲 FINAL RESULT 🎲","🎲 最终结果 🎲"],
      "🏆 ¡Ganador:": ["🏆 Winner","🏆 冠军"],
      "Campeón de la ronda": ["Round champion","本轮冠军"],
      "Recuento en curso": ["Counting votes","计票中"],
      "Compartir galardón": ["Share award","分享奖杯"],
      "Rescate completado": ["Rescue complete","救援成功"],
      "Ganó el desempate": ["Won the tiebreak","加赛获胜"],
      "Elección del clan": ["Clan’s choice","公会之选"],
      "Modo de pruebas activo en esta pestaña.": ["Preview enabled in this tab.","已在此标签页开启预览。"],
      "Modo de pruebas desactivado.": ["Preview disabled.","预览已关闭。"],
      "No se pudo comprobar la sesión. Volvé a conectar.": ["Couldn’t verify your session. Please reconnect.","无法验证登录状态，请重新连接。"],
      "Días": ["Days","天"],
      "Horas": ["Hours","时"],
      "Min": ["Min","分"],
      "Seg": ["Sec","秒"],
      "Ganador por rescate": ["Rescue winner","救援冠军"],
      "Ganador por desempate": ["Tiebreak winner","加赛冠军"],
      "Ganador de la ronda": ["Round winner","本轮冠军"],
      "Ronda sin sincronizar": ["Round out of sync","本轮尚未同步"],
      "Conectando con la ronda…": ["Connecting to the round…","正在连接本轮活动…"],
      "Ronda abierta · Sin fecha límite": ["Voting open · No deadline","投票进行中 · 无截止时间"],
      "Fin de la ronda": ["Round ends","本轮结束"],
      "Cierre de votación": ["Voting ends in","投票倒计时"],
      "Resuelto · Ronda cerrada": ["Solved · Round closed","已猜中 · 本轮已结束"],
      "Misterio resuelto": ["Mystery solved","已猜中"],
      "Volvé mañana": ["Try tomorrow","明天再试"],
      "Seguir investigando": ["Keep investigating","继续调查"],
      "Medalla obtenida ·": ["Medal earned ·","获得勋章 ·"],
      "¿Cuál de los tres finalistas es?": ["Which of the final three is it?","最后三位中，哪位是他？"],
      "Elegí un personaje…": ["Choose a character…","选择一个角色…"],
      "Tu reserva ·": ["Your licks ·","剩余次数 ·"],
      "de Admin": ["from Admin","管理员赠送"],
      "Pasadas completadas": ["All done","已全部完成"],
      "Reserva agotada": ["Out of licks","次数已用完"],
      "Dar otra pasada": ["Lick again","再舔一下"],
      "· descartado": ["· ruled out","· 已排除"],
      "Identidad revelada": ["Identity revealed","身份揭晓"],
      "Misterio anterior ·": ["Previous mascot ·","上一轮吉祥物 ·"],
      "Retrato de": ["Portrait of","角色立绘"],
      "Vidrio cubierto de glaseado blanco.": ["Portrait behind a white glaze.","白色涂层遮住的立绘。"],
      "pasadas.": ["licks.","次舔舐。"],
      "Esperando los datos de la ronda.": ["Waiting for the round to load.","正在等待本轮数据。"],
      "Ingresá con tu cuenta del clan para jugar.": ["Sign in with your clan account to play.","请登录公会账号后再挑战。"],
      "No se pudo leer tu progreso.": ["Couldn’t load your progress.","无法读取你的进度。"],
      "Sin conexión. Volvé a conectarte para jugar.": ["You’re offline. Reconnect to play.","网络已断开，请重新连接后再挑战。"],
      "Consultando tu progreso…": ["Loading your progress…","正在读取进度…"],
      "La ronda está cerrada. Tu progreso queda guardado.": ["The round has ended. Your progress is saved.","本轮已结束，进度已保存。"],
      "Completaste las cinco pasadas extra de esta ronda.": ["You’ve used all five extra licks this round.","本轮额外的五次舔舐已全部完成。"],
      "Identidad descubierta. Podés seguir usando tu reserva con este personaje.": ["Mystery solved. You can keep using your licks on him.","身份已揭晓。你还可以继续舔他。"],
      "Hoy no acertaste. Podés volver a responder mañana.": ["That’s a miss. Try another name tomorrow.","猜错了，明天再试试其他名字吧。"],
      "El vidrio está limpio. Otra pasada usa un lengüetazo de tu reserva. Podés responder ahora.": ["The glass is clear. Another lick costs one charge. You can guess now.","玻璃已经干净了。再舔一次会消耗一次储备，现在就可以回答。"],
      "El vidrio está limpio. Podés responder ahora.": ["The glass is clear. Make your guess!","玻璃已经干净了，猜猜他是谁！"],
      "Mañana se renueva tu lengüetazo. Hoy todavía podés responder.": ["Come back tomorrow for more licks. You can still guess today.","明天登录可补充次数。今天仍可回答。"],
      "Podés responder aunque todavía no hayas usado la reserva.": ["You can guess even before your first lick.","还没舔过也可以直接猜。"],
      "Ingresá de nuevo para jugar.": ["Sign in again to play.","请重新登录后再挑战。"],
      "Cambió la ronda. Abrí el nuevo misterio.": ["The round changed. Open the new mystery.","轮次已更新，请打开新的挑战。"],
      "La ronda ya se cerró.": ["This round has ended.","本轮已结束。"],
      "La arena está en mantenimiento.": ["The arena is under maintenance.","竞技场正在维护中。"],
      "Empezó otro día. Volvé a confirmar.": ["It’s a new day. Please confirm again.","新的一天开始了，请重新确认。"],
      "El progreso cambió. Revisá tu reserva antes de dar otra pasada.": ["Your progress changed. Check your balance before licking again.","进度已更新，再舔之前请查看剩余次数。"],
      "Uff… rico~. Se te nota el entusiasmo, eh.": ["Mmm… nice~. Someone’s eager, huh?","唔……真舒服～你还挺热情嘛。"],
      "Unff… sí que te gusta lamer. Y no lo digo por el helado~": ["Unff… you really like licking. And I don’t mean ice cream~","嗯……你还真爱舔啊。我说的可不是冰淇淋哦～"],
      "Sabés que hay otros lados que también se pueden lamer… para practicar, obvio~": ["You know, there are other places you could lick… just for practice, of course~","其实还有别的地方可以舔……当然，只是为了练习啦～"],
      "¿Y si mezclamos saliva? Es por ciencia, no por vicio~": ["Wanna swap spit? For science, obviously~","要不要交换一下口水？当然是为了科学研究啦～"],
      "Eres insaciable… Te otorgo el logro ‘Boyfriend’ con CUM~ y beca para seguir practicando de rodillas… digo, en el podio.": ["You’re insatiable… You’ve earned the BoyFriend achievement, with CUM~ and a scholarship to keep practicing on your knees… I mean, on the podium.","你真是贪得无厌……授予你「BoyFriend」成就，附赠精液～再给你一份奖学金，让你继续跪着练习……我是说，在领奖台上。"],
      "Ya resolviste este misterio.": ["You’ve already solved this mystery.","你已经猜中本轮角色了。"],
      "Ya usaste tu reserva. Volvé mañana.": ["You’re out of licks. Come back tomorrow.","次数已用完，明天再来吧。"],
      "Ya completaste las pasadas extra de esta ronda.": ["You’ve used all your extra licks this round.","本轮额外次数已用完。"],
      "Elegí un personaje de la lista.": ["Choose a character from the list.","请从列表中选择一个角色。"],
      "Mañana podés volver a responder.": ["You can guess again tomorrow.","明天可以再次作答。"],
      "Ya descartaste a ese personaje en esta ronda.": ["You already ruled out that character this round.","本轮已排除该角色。"],
      "Logro Obtenido": ["Achievement unlocked","成就已解锁"],
      "En verdad que te gusta lamer mis patitas~": ["You really love licking my paws, don’t you~","你真的很喜欢舔我的爪爪呢～"],
      "Y dime.. a que sabe el CUM invisible?~": ["So… what does invisible CUM taste like?~","说说看……隐形的精液是什么味道呀？～"],
      "Así que te gusta lamer CUM~": ["So you like licking CUM~","原来你喜欢舔精液呀～"],
      "pasada": ["lick","次"],
      "pasadas": ["licks","次"],
      "% limpio": ["% cleared","% 已清除"],
      "¿Te animás a romper el hielo con la lengua?": ["Dare to break the ice with your tongue?","敢用舌头来破冰吗？"],
      "Ese vidrio pide un lengüetazo. ¿Quién se atreve?": ["That glass is begging for a lick. Who’s up for it?","这块玻璃正等着被舔呢。谁敢来？"],
      "Acercate un poquito. El primer movimiento es tuyo.": ["Come a little closer. You make the first move.","再靠近一点。这次你先来。"],
      "¿Te quedaste con ganas de seguir lamiendo a este macho? Mañana te espera acá.": ["Still want another taste of him? He’ll be right here tomorrow.","还想再舔舔他？明天他还在这里等你。"],
      "Guardate esas ganas para mañana. Él sabe esperarte.": ["Save that appetite for tomorrow. He can wait.","把这份渴望留到明天吧。他愿意等你。"],
      "Por hoy lo dejaste con la intriga. Mañana tienen otra cita.": ["You’ve kept him guessing today. You two have a date tomorrow.","今天就先吊吊他的胃口。明天你们还有个约会。"],
      "Todavía te queda lengua para otra pasada. ¿Seguís o te la jugás?": ["Your tongue’s got another lick in it. Keep going or take a guess?","舌头还能再来一下。继续舔，还是直接猜？"],
      "Ese vidrio aguanta otra pasada. ¿Y vos?": ["The glass can take another lick. Can you?","玻璃还能再来一下。你呢？"],
      "Te guardaste un lengüetazo. Qué lindo momento para usarlo.": ["You saved a lick. Now’s a lovely time to use it.","你还留了一次机会。现在用正合适。"],
      "Quedan tres. Si te quedaste con ganas, mañana podés limpiar más.": ["Three left. Come back tomorrow to clear a little more.","还剩三位。明天可以再清掉一点。"],
      "Podés decir su nombre hoy o seguir lamiendo mañana.": ["Say his name today or keep licking tomorrow.","今天说出他的名字，或者明天接着舔。"],
      "Llegaste a los tres finalistas. Mañana ese vidrio vuelve a ser tuyo.": ["You’re down to three. That glass is all yours tomorrow.","只剩三位了。明天这块玻璃就归你啦。"],
      "Ya quedó impecable. Ahora decime su nombre.": ["All clean. Now tell me his name.","全干净了。现在告诉我他的名字吧。"],
      "A esta altura ya hay confianza. ¿Cómo se llama?": ["You two must be close by now. What’s his name?","你们已经很熟了吧。他叫什么？"],
      "Lo tenés frente a vos. ¿Te animás a decir su nombre?": ["He’s right in front of you. Dare to say his name?","他就在你眼前。敢说出他的名字吗？"],
      "Ese nombre no era. Mañana tenés revancha, si te animás.": ["Wrong name. Think you can do better tomorrow?","名字不对。敢不敢明天再试？"],
      "Te hiciste desear. Volvé mañana a probar con otro nombre.": ["Playing hard to get? Come back tomorrow and try another name.","故意吊人胃口吗？明天换个名字试试吧。"],
      "Hoy te dejó con la duda. Mañana podés volver a jugártela.": ["He’s left you wondering. Take another shot tomorrow.","他今天让你猜不透。明天再试一次吧。"],
      "Lo tenías en la punta de la lengua.": ["It was on the tip of your tongue.","答案就在你的舌尖上。"],
      "Con que ya se conocían… Bien jugado.": ["So you two have met… Well played.","原来你们早就认识……猜得漂亮。"],
      "Te acordaste de su nombre. Eso suma puntos.": ["You remembered his name. That earns you points.","你记得他的名字。加分！"],
      "Reproducir ambiente": ["Resume effects","继续播放特效"],
      "Se guarda en este navegador.": ["Saved in this browser.","设置将保存在此浏览器中。"],
      "Sin conexión para guardar en tu perfil.": ["Reconnect to save to your profile.","请联网后再保存到个人资料。"],
      "No se pudo leer el tema de tu perfil.": ["Couldn’t load your saved theme.","无法读取已保存的主题。"],
      "Consultando tu perfil…": ["Loading profile…","正在读取个人资料…"],
      "Se guarda en tu perfil del clan.": ["Saved to your clan profile.","设置将保存在公会个人资料中。"],
      "Guardando en tu perfil…": ["Saving to your profile…","正在保存到个人资料…"],
      "No se pudo guardar. Volvé a intentarlo.": ["Couldn’t save. Try again.","保存失败，请重试。"],
      "Reproducir portada": ["Resume slideshow","继续轮播"],
      "Tus medallas aparecerán aquí.": ["Your medals will appear here.","获得的勋章将在这里展示。"],
      "Reintentar": ["Retry","重试"],
      "Sin conexión con la ronda. Podés recorrer los campeones mientras se restablece.": ["Disconnected. You can browse champions while we reconnect.","连接已断开，重新连接期间仍可浏览角色。"],
      "Reintentando la conexión con la ronda…": ["Reconnecting to the round…","正在重新连接本轮活动…"],
      "Sin conexión con la ronda. Volvé a intentar.": ["You’re offline. Reconnect and try again.","网络已断开，请重新连接后再试。"],
      "Se interrumpió la conexión al solicitar turno.": ["Connection lost while waiting for your turn.","排队时连接中断。"],
      "La ronda está ocupada. Volvé a intentar.": ["The round is busy. Please try again.","当前操作较多，请重试。"],
      "Se interrumpió la conexión.": ["Connection lost.","连接中断。"],
      "Se interrumpió la conexión. Revisá el estado de la ronda.": ["Connection lost. Check the round before trying again.","连接中断。请先查看本轮状态再重试。"],
      "Elección inválida.": ["Invalid selection.","选择无效。"],
      "La ronda cambió o ya está cerrada.": ["This round has changed or ended.","本轮已变更或结束。"],
      "Ingresá con tu nombre y PIN.": ["Sign in with your name and PIN.","请使用昵称和 PIN 码登录。"],
      "Ya registraste una predicción en esta ronda.": ["You already made a prediction this round.","本轮已提交预测。"],
      "Ya usaste tu voto en esta ronda.": ["You already used your vote this round.","本轮选票已用完。"],
      "El estado del campeón cambió. Revisá la sala de rescate.": ["The champion’s status changed. Check the rescue room.","角色状态已变化，请查看救援室。"],
      "<h2>Instalar WOOFIA XXL</h2><p>En Safari, abrí Compartir, elegí Agregar a inicio y confirmá en Agregar.</p><form method=\"dialog\"><button>Cerrar</button></form>": ["<h2>Install WOOFIA XXL</h2><p>In Safari, tap Share, choose Add to Home Screen and tap Add.</p><form method=\"dialog\"><button>Close</button></form>","<h2>安装 WOOFIA XXL</h2><p>在 Safari 中轻点“分享”，选择“添加到主屏幕”，再轻点“添加”。</p><form method=\"dialog\"><button>关闭</button></form>"],
      "Hay una nueva versión de WOOFIA XXL.": ["A new version of WOOFIA XXL is available.","WOOFIA XXL 有新版本。"],
      "Actualizar": ["Update","更新"],
      "EN COOLDOWN": ["ON COOLDOWN","冷却中"],
      "calculando...": ["calculating…","计算中…"],
      "rescates": ["rescues","次救援"],
      "SALVAR": ["RESCUE","救援"],
      "¡EMPATE DETECTADO!": ["IT’S A TIE!","平票！"],
      "están igualados con": ["are tied at","各得"],
      "con": ["with","各得"],
      "votos cada uno.": ["votes each.","票。"],
      "El ganador se decidirá por": ["The winner will be decided by a","将通过"],
      "lanzamiento de dados": ["dice roll","掷骰子决定胜者"],
      "¡No te lo pierdas!": ["Don’t miss it!","别错过！"],
      "Desempate automático en vivo para todo el clan": ["Live tiebreak for the whole clan","全公会同步观看掷骰决胜"],
      "Programando desempate por dados...": ["Setting up the dice roll…","正在准备掷骰…"],
      "Personaje": ["Character","角色"],
      "Personajes": ["Characters","角色"]
    };
    const picker = document.getElementById('arenaLanguage');
    const params = new URLSearchParams(location.search);
    let lang = 'es';
    if (picker) {
      const explicit = params.get('lang');
      let saved;
      try { saved = localStorage.getItem('woofia_language'); } catch {}
      const requested = explicit || saved;
      if (['en','zh','es'].includes(requested)) lang = requested;
    }

    function local(es, en, zh) {
      return lang === 'zh' ? zh : lang === 'en' ? en : es;
    }

    function tr(text) {
      if (lang === 'es') return text;
      const key = text.trim();
      if (!Object.hasOwn(messages,key)) return text;
      return text.replace(key, messages[key][lang === 'en' ? 0 : 1]);
    }

    if (picker) {
      document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
      picker.value = lang;
      picker.addEventListener('change', () => {
        const url = new URL(location.href);
        url.searchParams.delete('reset');
        try {
          localStorage.setItem('woofia_language', picker.value);
          url.searchParams.delete('lang');
        } catch { url.searchParams.set('lang', picker.value); }
        if (url.href === location.href) location.reload();
        else location.replace(url.href);
      });
      if (lang !== 'es') {
        document.title = tr(document.title);
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const node = walker.currentNode;
          if (node.parentElement.matches('script,style,option,noscript')) continue;
          const translated = tr(node.data);
          if (translated !== node.data) node.data = translated;
        }
        for (const attr of ['aria-label','placeholder','title']) {
          for (const el of document.querySelectorAll('['+attr+']')) el.setAttribute(attr,tr(el.getAttribute(attr)));
        }
        document.querySelector('meta[name=description]').content = local('',
          'Vote for the next AXCEND LATAM clan mascot. One vote per player. Results at the end of the round.',
          '为 AXCEND LATAM 公会选出下一位吉祥物。每人一票，投票结束后公布结果。');
      }
    }

    // Coordenadas porcentuales sobre el retrato 4:5 encuadrado desde arriba.
    const clues = {
      "Akaoni Atsushi": [[70, 13, "Mechones verde menta."], [44, 35, "Cejas negras sobre ojos rojizos."], [84, 43, "Una oreja puntiaguda de piel roja."]],
      "Baade": [[43, 14, "Un aro metálico sobre fondo dorado."], [52, 68, "Un cigarrillo asoma de la boca."], [75, 51, "Pelaje gris bajo el casco."]],
      "Capt. Locke": [[37, 10, "Una insignia dorada."], [65, 31, "Un ojo amarillo bajo la visera."], [44, 60, "Un hocico ancho de tono marfil."]],
      "Choi Yuhee": [[45, 13, "Un mechón cobrizo."], [62, 33, "Un ojo celeste."], [45, 55, "Una sonrisa rodeada de pelo crema."]],
      "Choi Yuhyun": [[45, 11, "Líneas rojas y doradas en el sombrero."], [80, 61, "Una hilera de cuentas oscuras."], [48, 45, "Marcas oscuras sobre pelaje canela."]],
      "Code B": [[49, 86, "Una bufanda color vino."], [39, 45, "Un ojo rojo enmarcado en negro."], [47, 60, "Un hocico beige bajo el pelo oscuro."]],
      "Code K": [[71, 24, "Una oreja redonda y rosada."], [42, 43, "Anteojos finos de marco circular."], [55, 66, "Pelaje claro alrededor de la boca."]],
      "Croc Nile": [[63, 14, "Un casco de tono magenta."], [52, 88, "Una cadena dorada de eslabones gruesos."], [74, 48, "Escamas azules alrededor del ojo."]],
      "Dallawan": [[40, 15, "Una visera de borde amarillo."], [49, 44, "Un hocico oscuro y ancho."], [77, 33, "Un ojo turquesa bajo la visera."]],
      "Fogue": [[57, 16, "Un flequillo marrón oscuro."], [61, 43, "Un ojo turquesa junto al pelo naranja."], [50, 69, "Un hocico de pelaje crema."]],
      "Guala": [[29, 19, "Una pieza curva con borde violeta."], [47, 58, "Una nariz ovalada y oscura."], [77, 43, "Una mejilla azul clara con una marca rosada."]],
      "Hakui": [[32, 21, "Franjas blancas y amarillas."], [45, 48, "Un iris violeta junto a una marca naranja."], [54, 63, "Un colmillo junto a la lengua rosada."]],
      "Kagekuni": [[44, 16, "Un sombrero con banda oscura y adornos dorados."], [27, 54, "Una cadenita cae junto al hocico."], [56, 68, "Pelaje marrón alrededor de la boca."]],
      "Kantos": [[68, 10, "Un pequeño cuerno amarillo."], [44, 34, "Ojos de distinto color."], [72, 46, "Una marca naranja sobre una mejilla blanca."]],
      "Kumoyama": [[42, 19, "Rojo y negro en el tocado."], [53, 42, "Una franja oscura atraviesa el rostro."], [49, 66, "Pelaje claro debajo del hocico."]],
      "Leo von Narcis": [[40, 85, "Un lazo azul."], [72, 19, "Una oreja clara entre mechones largos."], [52, 45, "Una sonrisa con un ojo entrecerrado."]],
      "Mikeroo": [[72, 11, "Una cresta verde."], [42, 47, "Una cicatriz cruza la mejilla."], [38, 59, "Un colmillo claro junto al hocico."]],
      "Model AZ": [[48, 26, "Una diadema clara con detalles turquesa."], [41, 48, "Dos luces celestes hacen de ojos."], [48, 57, "Una boca dibujada con luz azul."]],
      "Orem": [[66, 12, "Una insignia dorada sobre la visera."], [53, 32, "Un ojo azul bajo el ala de la gorra."], [70, 87, "Una corbata roja."]],
      "Owlbert": [[49, 17, "Plumas violetas entre marcas amarillas."], [37, 41, "Un aro dorado rodea un ojo azul."], [50, 54, "Un pico pequeño y oscuro."]],
      "Paul the Bear": [[45, 14, "Una gorra blanca con una insignia."], [43, 36, "Una nariz negra sobre pelo blanco."], [55, 47, "Una lengua rosada en una sonrisa."]],
      "Shibahiko": [[40, 12, "Un mechón rojo erguido."], [38, 36, "Un iris verde en el pelo claro."], [20, 53, "Una marca negra corta en la mejilla."]],
      "Spunk": [[48, 12, "Un flequillo negro con mechas rojas."], [67, 17, "Un cuerno oscuro sobre la frente."], [47, 54, "Una sonrisa de dientes afilados."]],
      "Sylas": [[48, 20, "Una boina ladeada de color gris."], [61, 41, "Una franja clara bordea el ojo."], [27, 59, "Una nariz oscura en un hocico largo."]],
      "Tayangsuyi": [[80, 10, "Un mechón naranja entre pelo gris oscuro."], [58, 43, "Una marca naranja rodea el ojo."], [64, 63, "Una sonrisa de dientes puntiagudos."]],
      "Tyrantino": [[48, 18, "Una punta facetada sobre la frente."], [83, 24, "Un cuerno oscuro y curvado."], [51, 47, "Un hocico azul con dos colmillos pequeños."]],
      "Yorick": [[56, 12, "Cabello oscuro recogido arriba."], [82, 41, "Una oreja verde puntiaguda."], [39, 55, "Un colmillo claro sobresale de la sonrisa."]],
      "Aldun": [[47, 14, "Una banda azul sobre el pelo cobrizo."], [16, 35, "Un adorno con detalles verdes junto a la sien."], [54, 46, "Una sonrisa pequeña sobre piel morena."]],
      "Baiel": [[32, 18, "Un mechón turquesa con puntas claras."], [42, 38, "Un iris amarillo."], [45, 75, "Un pequeño mechón blanco bajo el mentón."]],
      "Beernox": [[49, 16, "Una franja oscura en el casco cobrizo."], [55, 31, "Dos luces rojas se asoman por una ranura."], [38, 92, "Una pajarita violeta."]],
      "Boss Ren": [[48, 34, "Anteojos rectangulares de cristales oscuros."], [44, 50, "Un bigote blanco y ancho."], [51, 66, "Una barba corta y blanca."]],
      "Byun Woogyu": [[40, 12, "Cabello corto de tonos violeta y azul."], [31, 37, "Un iris violeta junto a un ojo guiñado."], [49, 56, "Un colmillo asoma en la sonrisa."]],
      "Covetous Wolf": [[46, 30, "Una ceja negra de trazo grueso."], [50, 57, "Una barba de contornos rectos."], [44, 84, "Un collar de cuentas amarillas."]],
      "Croklein": [[52, 16, "Una cinta roja con bordes claros."], [68, 35, "Un ojo amarillo bajo una placa verde."], [45, 55, "Escamas verdes sobre una mandíbula clara."]],
      "Damian": [[36, 17, "Antiparras oscuras en la frente."], [50, 87, "Una bufanda azul."], [69, 43, "Un ojo anaranjado."]],
      "Divine Blessing Suichong": [[51, 18, "Un cuerno negro entre mechones cobrizos."], [71, 40, "Marcas oscuras en torno a un ojo dorado."], [49, 57, "Colmillos grandes junto a la boca."]],
      "Duncan Charles": [[53, 13, "Un mechón naranja sobre pelo oscuro."], [53, 38, "Anteojos de sol con montura metálica."], [72, 54, "Un cigarrillo en la comisura."]],
      "Famido": [[48, 14, "Un casco amarillo con placas metálicas."], [55, 41, "Un ojo ámbar rodeado de pelo gris."], [47, 65, "Una sonrisa que deja ver los colmillos."]],
      "Gandope": [[47, 19, "Un triángulo verde en el casco."], [83, 20, "Una pieza roja en un lateral del casco."], [39, 42, "Un ojo amarillo junto al flequillo."]],
      "Golden Ryder": [[56, 15, "Cabello rubio de puntas marcadas."], [47, 39, "Antiparras de cristal teñido."], [63, 61, "Una sonrisa sobre piel morena."]],
      "Haniya": [[50, 14, "Pelo rubio corto con mechones ondulados."], [47, 42, "Anteojos angostos con montura clara."], [50, 68, "Un mentón de líneas rectas."]],
      "Hellhound Anuberus": [[51, 14, "Una pieza dorada en el centro de la frente."], [29, 37, "Marcas doradas alrededor del ojo."], [48, 57, "Un hocico largo y negro."]],
      "Invisible Man": [[27, 18, "Un auricular circular con luces azules."], [63, 36, "Una visera azul oscura cubre la cara."], [48, 81, "Un aro turquesa alrededor del cuello."]],
      "Izuminosuke": [[17, 19, "Una oreja redonda de borde gris."], [50, 34, "Una nariz negra entre ojos claros."], [50, 59, "Un mentón oscuro bajo el hocico."]],
      "Jeffery": [[43, 14, "Pelo rubio peinado a un lado."], [71, 37, "Una marca rosada debajo de un ojo claro."], [60, 65, "Un micrófono llega hasta la boca."]],
      "Jet Black": [[56, 14, "Cabello negro con un mechón rojo."], [47, 40, "Un ojo rojo bajo una ceja oscura."], [38, 82, "Una tira de tela ribeteada de amarillo."]],
      "Ju Chenhan": [[54, 13, "Cabello corto de tono granate."], [47, 36, "Anteojos grandes de marco negro."], [54, 58, "Una barba corta de tono castaño."]],
      "Khafka": [[60, 12, "Líneas turquesa siguen el contorno de la cabeza."], [78, 38, "Un aro pequeño en la oreja."], [42, 68, "Una barba turquesa."]],
      "Kyrian": [[47, 13, "Pelo muy corto y claro."], [45, 37, "Un ojo azul bajo una ceja oscura."], [55, 78, "Un cuello alto con adornos dorados."]],
      "Lin Yuzhan": [[52, 24, "Una cinta ancha de color amarillo."], [48, 44, "Ojos oscuros bajo la cinta."], [53, 79, "Una bufanda de dos tonos."]],
      "Meng": [[53, 14, "Cabello claro peinado hacia atrás."], [42, 39, "Un iris violeta claro."], [78, 49, "Un aro en la oreja."]],
      "Mengkui": [[73, 13, "Un cuerno curvo sobre el cabello claro."], [39, 37, "Un mechón largo oculta uno de los ojos."], [80, 58, "Un auricular redondo a la altura del hocico."]],
      "Mountain Lord Lee Taeho": [[45, 30, "Franjas negras sobre el pelaje naranja."], [44, 55, "Una nariz ancha de tono rojizo."], [51, 89, "Un collar dorado junto a la tela naranja."]],
      "Moyru": [[49, 19, "Manchas negras en la frente clara."], [36, 39, "Un ojo verde con borde oscuro."], [46, 58, "Puntos oscuros en el hocico blanco."]],
      "Muwatakha": [[56, 15, "Cabello rojo corto."], [39, 52, "Una raya azul atraviesa la mejilla."], [54, 43, "Una marca blanca sobre la nariz."]],
      "Otherworld Blade Mumei": [[45, 13, "El ala de un sombrero de tonos tierra."], [38, 38, "Un ojo verde junto al pelo violeta."], [50, 56, "Un hocico claro con puntos negros."]],
      "Oyamada Mataya": [[49, 17, "Placas oscuras con anillos naranjas."], [60, 41, "Un iris verde bajo la placa frontal."], [53, 57, "Una nariz rojiza rodeada de pelo blanco."]],
      "Paddy": [[45, 12, "Pelo castaño levantado hacia un lado."], [82, 35, "Un auricular con una línea clara."], [57, 67, "Un micrófono bordea el mentón."]],
      "Paper Bag Man": [[50, 20, "Una superficie de papel color avellana."], [36, 41, "Una abertura negra de borde recto."], [79, 60, "Un pliegue diagonal en la bolsa."]],
      "Racles": [[77, 18, "Una oreja triangular de interior claro."], [50, 38, "Una ceja blanca sobre un ojo azul."], [52, 56, "Una sonrisa sobre el pelaje rojo."]],
      "Ricano": [[35, 27, "Un iris celeste sobre una zona amarilla."], [30, 52, "Almohadillas rosadas en una pata levantada."], [73, 46, "Pelaje claro bordeado de naranja."]],
      "Rutenix": [[79, 16, "Una oreja alta de interior claro."], [45, 42, "Un hocico pequeño entre mejillas claras."], [59, 81, "Una capucha clara bajo la chaqueta."]],
      "Saeng": [[57, 21, "Anteojos rojos apoyados sobre la frente."], [50, 42, "Una nariz negra y ancha."], [52, 61, "Un colmillo sobre el pelaje blanco."]],
      "Shin Rirang": [[47, 19, "Un flequillo blanco con reflejos celestes."], [61, 37, "Un iris turquesa bajo una ceja clara."], [36, 56, "Una nariz oscura de forma triangular."]],
      "Souran": [[47, 18, "Una melena de mechones dorados."], [59, 42, "Un ojo verde en una zona de pelo oscuro."], [70, 60, "Un colmillo blanco junto al hocico."]],
      "Tamamaru": [[45, 15, "Un mechón corto de color miel."], [66, 37, "Un ojo dorado rodeado de pelo claro."], [52, 58, "Una boca abierta con dientes pequeños."]],
      "Thug Ed": [[52, 23, "Un flequillo magenta cubre parte de la frente."], [44, 40, "Un ojo bajo el flequillo largo."], [53, 80, "Una cadena amarilla en el cuello."]],
      "Wang": [[53, 18, "Una gorra oscura sobre una banda roja."], [53, 39, "Una mirada clara bajo la visera."], [56, 59, "Un hocico color crema entre pelo violeta."]],
      "Watanabe Hitoha": [[48, 20, "Un sombrero oscuro con una banda trenzada."], [65, 45, "Un ojo naranja rodeado de rayas oscuras."], [29, 61, "Un pico color ocre."]],
      "Water loving Paul": [[49, 16, "Antiparras celestes sobre la frente."], [46, 40, "Una nariz negra entre pelo blanco."], [62, 87, "Una guirnalda con flores de colores."]],
      "Wave Charger Dallawan": [[45, 21, "Antiparras oscuras con reflejos azulados."], [66, 42, "Un iris turquesa en el pelaje marrón."], [68, 77, "Una prenda naranja con una hebilla metálica."]],
      "Xuying": [[32, 17, "Un largo mechón oscuro con una franja clara."], [69, 47, "Un cristal redondo junto al hocico."], [49, 86, "Una cadena dorada en el cuello."]],
      "Ya Namhyun": [[49, 18, "Un flequillo negro cae hacia los ojos."], [48, 38, "Anteojos negros de marco grueso."], [52, 58, "Una mascarilla oscura cubre la boca."]],
      "Yan Jiming": [[46, 15, "Una cresta de pelo azul con una franja rosa."], [66, 38, "Un ojo claro debajo de una ceja oscura."], [52, 72, "Un pequeño mechón rosa en el mentón."]],
      "Ying Hugeeu": [[50, 15, "Pelo corto y oscuro peinado hacia arriba."], [46, 38, "Un iris celeste bajo una ceja gruesa."], [47, 82, "Una tira azul ancha cruza el hombro."]],
      "Yugo": [[50, 28, "Cejas oscuras y anchas."], [40, 45, "Una línea bajo el ojo."], [47, 86, "Un collar de cuentas claras."]],
      "Zetto": [[51, 19, "Una placa naranja en forma de punta."], [54, 40, "Dos luces amarillas en la máscara."], [49, 60, "Un respirador con detalles amarillos."]],
      "Code XY": [[18, 18, "Una insignia dorada en la gorra."], [53, 35, "Un ojo celeste entre mechones violetas."], [27, 59, "Colmillos blancos bajo el hocico oscuro."]],
      "Crimson Moon Code B": [[29, 24, "Una estrella dorada sobre el antifaz."], [57, 42, "Un ojo rojo enmarcado en negro."], [88, 94, "Una rosa roja en la solapa."]],
      "Delacroy": [[19, 35, "Una oreja clara bajo una cresta dorada."], [57, 40, "Una ceja turquesa sobre un ojo dorado."], [81, 50, "Escamas turquesas sobre el hocico rojo."]],
      "Warmaster Hakui": [[48, 17, "Un mechón de pelo plateado."], [64, 35, "Un iris amarillo bajo una ceja gris."], [24, 89, "Una franja naranja cruza la tela verde."]],
    };

    // Muestras tomadas del encuadre superior 4:5. Cada gama aparece en varios retratos.
    const samples = {
      "Akaoni Atsushi": [50, 83, "sombra"],
      "Aldun": [50, 65, "calido"],
      "Baade": [50, 71, "sombra"],
      "Baiel": [50, 88, "luz"],
      "Beernox": [31, 88, "sombra"],
      "Boss Ren": [40, 88, "gris"],
      "Byun Woogyu": [69, 77, "calido"],
      "Capt. Locke": [50, 88, "frio"],
      "Choi Yuhee": [69, 88, "luz"],
      "Choi Yuhyun": [31, 88, "calido"],
      "Code B": [31, 71, "sombra"],
      "Code K": [50, 77, "calido"],
      "Covetous Wolf": [50, 77, "calido"],
      "Croc Nile": [50, 77, "calido"],
      "Croklein": [40, 77, "calido"],
      "Dallawan": [69, 88, "calido"],
      "Damian": [69, 83, "frio"],
      "Divine Blessing Suichong": [40, 83, "luz"],
      "Duncan Charles": [31, 71, "gris"],
      "Famido": [69, 88, "calido"],
      "Fogue": [50, 65, "luz"],
      "Gandope": [50, 65, "luz"],
      "Golden Ryder": [50, 65, "calido"],
      "Guala": [50, 77, "luz"],
      "Hakui": [50, 77, "gris"],
      "Haniya": [69, 83, "calido"],
      "Hellhound Anuberus": [50, 71, "sombra"],
      "Invisible Man": [60, 77, "gris"],
      "Izuminosuke": [50, 77, "calido"],
      "Jeffery": [40, 77, "calido"],
      "Jet Black": [50, 65, "calido"],
      "Ju Chenhan": [50, 65, "calido"],
      "Kagekuni": [40, 77, "sombra"],
      "Kantos": [50, 65, "luz"],
      "Khafka": [60, 77, "calido"],
      "Kumoyama": [50, 65, "luz"],
      "Kyrian": [40, 65, "calido"],
      "Leo von Narcis": [50, 83, "frio"],
      "Lin Yuzhan": [31, 77, "frio"],
      "Meng": [60, 83, "sombra"],
      "Mengkui": [50, 88, "gris"],
      "Mikeroo": [40, 83, "calido"],
      "Model AZ": [50, 65, "sombra"],
      "Mountain Lord Lee Taeho": [40, 88, "sombra"],
      "Moyru": [60, 77, "luz"],
      "Muwatakha": [50, 83, "calido"],
      "Orem": [60, 71, "calido"],
      "Otherworld Blade Mumei": [31, 83, "sombra"],
      "Owlbert": [69, 65, "gris"],
      "Oyamada Mataya": [50, 71, "luz"],
      "Paddy": [31, 77, "calido"],
      "Paper Bag Man": [40, 65, "calido"],
      "Paul the Bear": [31, 83, "luz"],
      "Racles": [50, 77, "sombra"],
      "Ricano": [31, 83, "frio"],
      "Rutenix": [50, 65, "luz"],
      "Saeng": [31, 71, "sombra"],
      "Shibahiko": [31, 65, "luz"],
      "Shin Rirang": [50, 71, "gris"],
      "Souran": [50, 83, "calido"],
      "Spunk": [50, 65, "luz"],
      "Sylas": [31, 83, "sombra"],
      "Tamamaru": [69, 88, "frio"],
      "Tayangsuyi": [40, 77, "sombra"],
      "Thug Ed": [60, 77, "calido"],
      "Tyrantino": [50, 65, "luz"],
      "Wang": [40, 77, "frio"],
      "Watanabe Hitoha": [60, 77, "luz"],
      "Water loving Paul": [50, 65, "luz"],
      "Wave Charger Dallawan": [69, 88, "calido"],
      "Xuying": [40, 71, "calido"],
      "Ya Namhyun": [50, 65, "sombra"],
      "Yan Jiming": [50, 65, "calido"],
      "Ying Hugeeu": [50, 71, "calido"],
      "Yorick": [40, 83, "frio"],
      "Yugo": [50, 77, "calido"],
      "Zetto": [50, 71, "gris"],
      "Code XY": [49, 87, "frio"],
      "Crimson Moon Code B": [45, 85, "calido"],
      "Delacroy": [40, 75, "luz"],
      "Warmaster Hakui": [55, 79, "calido"],
    };

    // El orden habitual reserva la primera señal de la edición original para el final.
    // En estos retratos, otro de los tres detalles resulta más distintivo.
    const finalDetail = {
      'Akaoni Atsushi':2,'Baade':1,'Choi Yuhee':2,'Code K':1,'Croc Nile':2,'Guala':2,
      'Kantos':0,'Model AZ':2,'Owlbert':2,'Spunk':1,'Tayangsuyi':2,'Yorick':2,
      'Beernox':1,'Boss Ren':2,'Covetous Wolf':1,'Damian':1,'Duncan Charles':2,
      'Haniya':1,'Invisible Man':1,'Jeffery':2,'Ju Chenhan':1,'Khafka':2,
      'Mengkui':2,'Oyamada Mataya':0,'Paddy':2,'Paper Bag Man':2,'Ricano':1,
      'Watanabe Hitoha':2,'Water loving Paul':2,'Xuying':1,'Ya Namhyun':2,'Zetto':2
    };
    const pigmentOf = name => samples[name][2];
    // Radios en píxeles del vidrio 400 × 500. La segunda y la tercera pasada comparten enfoque.
    const passStyles = [
      {blur:26,length:46,thickness:26},
      {blur:13,length:72,thickness:42},
      {blur:13,length:86,thickness:54},
      {blur:7,length:105,thickness:65},
      {blur:3,length:125,thickness:78}
    ];
    const openingPasses=passStyles.length;
    const sweepBands=5;
    const glassIsClean=count=>count>=openingPasses+sweepBands;
    const passLabel=count=>count+(count===1?tr(" pasada"):tr(" pasadas"));

    // Las pasadas son horizontales. Priorizamos bandas que aún estén tapadas.
    function uncovered(choices,opened) {
      const distance=([x,y])=>Math.min(...opened.map(([a,b])=>((x-a)*.6)**2+((y-b)*1.4)**2));
      return choices.reduce((best,c)=>distance(c)>distance(best)?c:best);
    }
    function stages(name, edition=2) {
      const original=clues[name];
      if (!original) return [];
      const [x,y]=samples[name];
      const last=finalDetail[name] ?? 0;
      const middle=last===1?2:1;
      const opening=edition===1 ? original.slice() : [[x,y],original[middle],original[last]];
      const spare=original[3-middle-last];
      const fourth=uncovered([spare,[35,56],[66,56],[42,72],[63,75]],opening);
      const fifth=uncovered([[50,36],[38,30],[62,41],[48,48],[55,54]],opening.concat([fourth]));
      return [...opening,fourth,fifth];
    }

    const extraLines = [
      tr("Uff… rico~. Se te nota el entusiasmo, eh."),
      tr("Unff… sí que te gusta lamer. Y no lo digo por el helado~"),
      tr("Sabés que hay otros lados que también se pueden lamer… para practicar, obvio~"),
      tr("¿Y si mezclamos saliva? Es por ciencia, no por vicio~"),
      tr("Eres insaciable… Te otorgo el logro ‘Boyfriend’ con CUM~ y beca para seguir practicando de rodillas… digo, en el podio.")
    ];
    const fullyRevealed = play => Boolean(play.acertado) || glassIsClean(play.pistas || 0);

    function reserveLimit(config) {
      const limit=config?.sombra_max_lenguetazos;
      return Number.isSafeInteger(limit) && limit>0 ? limit : 1;
    }

    function dailyAmount(config) {
      const amount=config?.sombra_lenguetazos_diarios;
      return Number.isSafeInteger(amount) && amount>0 ? amount : 1;
    }

    function bonusLicks(state) {
      const amount=state?.lamidas_admin;
      return Number.isSafeInteger(amount) && amount>0 ? amount : 0;
    }

    const names = Object.keys(clues).sort();
    // Las rondas anteriores conservan su respuesta y sus sospechosos originales.
    const additions = new Set(['Code XY','Crimson Moon Code B','Delacroy','Warmaster Hakui']);
    const previousNames = names.filter(name => !additions.has(name));

    function hash(text) {
      let h = 2166136261;
      for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0),16777619);
      return h >>> 0;
    }
    function subject(cfg) {
      const token = String(roundId(cfg));
      const saved = cfg.sombra;
      if (saved?.ronda === token && names.includes(saved.nombre)) return saved.nombre;
      const candidates = previousNames.filter(name => name !== saved?.nombre);
      return candidates[hash(token) % candidates.length];
    }
    function nextMystery(cfg, token) {
      const previous = subject(cfg);
      const pool = names.filter(n => n !== previous);
      return {edicion:2,catalogo:81,ronda:String(token), nombre:pool[Math.floor(Math.random()*pool.length)],anterior:previous};
    }

    // Parte de los señuelos comparte detalles descritos en los retratos.
    const stopWords = new Set('sobre entre debajo junto borde bordes tono tonos clara claro oscuro oscura con una bajo para hacia alrededor color'.split(' '));
    const traits = new Map(names.map(n=>[n,new Set(clues[n].flatMap(clue =>
      clue[2].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z]+/).filter(w=>w.length>3 && !stopWords.has(w))))]));
    function editionOf(cfg) {
      return cfg?.sombra?.edicion === 2 && cfg.sombra.ronda === String(roundId(cfg)) ? 2 : 1;
    }
    function suspects(token, answer, edition=2, revealed=0, threshold=openingPasses, catalog=names) {
      const all = catalog.filter(n=>n!==answer).map(name=>({
        name, order:hash(token+'|'+name),
        matches:[...traits.get(name)].filter(t=>traits.get(answer).has(t)).length
      })).sort((a,b)=>a.order-b.order);
      if (edition === 2) {
        const ranked = all.slice().sort((a,b)=>b.matches-a.matches || a.order-b.order);
        const similar = ranked.filter(candidate=>pigmentOf(candidate.name)===pigmentOf(answer));
        const finalists = similar.slice(0,2);
        const decoys = revealed >= threshold ? finalists : [
          ...similar.slice(0,5),
          ...ranked.filter(candidate=>pigmentOf(candidate.name)!==pigmentOf(answer)).slice(0,6)
        ];
        return [answer,...decoys.map(c=>c.name)].sort((a,b)=>a.localeCompare(b,'es'));
      }
      const near = all.slice().sort((a,b)=>b.matches-a.matches).slice(0,6).map(i=>i.name);
      if (revealed>=threshold) return [answer,...near.slice(0,2)].sort((a,b)=>a.localeCompare(b,'es'));
      return [answer,...near,...all.filter(i=>!near.includes(i.name)).slice(0,5).map(i=>i.name)].sort((a,b)=>a.localeCompare(b,'es'));
    }

    // Núcleo de actividad. Todas las escrituras de este módulo se preparan dentro

    // Premios de cierre: h = Oráculo, s = Triple visión, g = Voto ganador, r = Rescatista.
    const rates={v:15,p:10,m:5,d:10,f:10,h:10,s:15,g:10,r:10,c:20,doble:5,rng:10};
    const visionSize=3;
    const count=n=>Number.isSafeInteger(n)&&n>0?n:0;
    const bestStreak=stats=>Math.max(count(stats?.streak_maximo),count(stats?.streak_actual));
    // El récord antiguo certifica una cantidad mínima. Puede solaparse con las medallas guardadas.
    const visionMedals=(stored,stats)=>Math.max(count(stored),Math.floor(bestStreak(stats)/visionSize));
    const score=row=>Object.entries(rates).reduce((sum,[key,rate])=>sum+count(row?.[key])*rate,0);
    const bookKey=token=>'r_'+encodeURIComponent(String(token)).replaceAll('.','%2E');
    const read=async(db,path)=>(await get(ref(db,path))).val();
    const current=id=>'actividad/actual/'+id;
    const personal=id=>'actividad/personal/'+id+'/';
    const sequence='actividad/secuencia';
    const bump=(edits,user,key,n=1)=>{edits[personal(user)+key]=increment(n);};
    async function finishActivity(db,edits,token,winner,method,date){
      const code=bookKey(token), path='actividad/historial/'+code;
      const [exists,pending,prior,choices,rescues]=await Promise.all([read(db,path),read(db,'actividad/actual'),read(db,'actividad/cierres'),
        read(db,'votantes'),method==='rescate'?read(db,'rescatadores'):null]);
      if(exists)return;
      const entries=new Map();
      for(const [id,row] of Object.entries(pending||{})){
        if(String(row?.t)===String(token))entries.set(id,{...row});
      }
      // El último rescate puede cerrar la votación en la misma escritura.
      const supports=new Map(Object.entries(rescues||{}));
      for(const [p,value] of Object.entries(edits)){
        if(p.startsWith('actividad/actual/'))entries.set(p.split('/')[2],{...value});
        if(p.startsWith('rescatadores/'))supports.set(p.split('/')[1],value);
      }
      const bonuses=new Map();
      function reward(id,name,key){
        if(!entries.has(id))entries.set(id,{nombre:name||id});
        const row=entries.get(id);
        row[key]=1;
        if(!bonuses.has(id))bonuses.set(id,{});
        bonuses.get(id)[key]=true;
        if(key!=='h'&&key!=='s')bump(edits,id,key);
      }
      for(const [p,pred] of Object.entries(edits)){
        if(!p.startsWith('predicciones/')||!pred?.acertada)continue;
        const id=p.split('/')[1];
        reward(id,pred.nombreOriginal,'h');
        if((count(pred.rachaAntes)+1)%visionSize===0){
          const path=personal(id)+'s';
          const prior=visionMedals(await read(db,path),{streak_maximo:pred.maxAntes,streak_actual:pred.rachaAntes});
          reward(id,pred.nombreOriginal,'s');
          edits[path]=prior+1;
        }
      }
      // El voto normal y la predicción son independientes. En un empate cuenta el resultado de los dados.
      if(method==='votos'||method==='rng'){
        for(const [id,vote] of Object.entries(choices||{})){
          if((vote?.personaje??vote)!==winner)continue;
          reward(id,vote.nombreOriginal,'g');
          if(entries.get(id).h)reward(id,vote.nombreOriginal,'doble');
          if(method==='rng')reward(id,vote.nombreOriginal,'rng');
        }
      }
      for(const [id,support] of supports){
        if((support?.personaje??support)!==winner||support?.paGanado)continue;
        reward(id,support?.nombreOriginal,'r');
        if(typeof support==='object')edits['rescatadores/'+id]={...support,paGanado:code};
        else edits['rescatadores/'+id]={personaje:winner,nombreOriginal:id,paGanado:code};
      }
      // En un mismo cierre, los bonos mantienen el orden de participación.
      if(bonuses.size){
        let order=count(edits[sequence]??await read(db,sequence));
        for(const id of [...bonuses.keys()].sort((a,b)=>count(entries.get(a).orden)-count(entries.get(b).orden)||a.localeCompare(b))){
          entries.get(id).orden=++order;
        }
        edits[sequence]=order;
      }
      // Las crónicas cuentan predicciones, aciertos y misterios sin guardar las elecciones.
      const jugadores=Object.fromEntries([...entries].filter(([,r])=>score(r)>0).map(([id,r])=>[id,{
        nombre:r.nombre||id,pa:score(r),orden:r.orden||0,p:r.p||r.h?1:0,h:r.h?1:0,d:r.d?1:0
      }]));
      if(!Object.keys(jugadores).length)return;
      // Estos premios son personales. El historial de temporada solo recibe PA y orden.
      await Promise.all(Object.entries(choices||{}).map(async([id,vote])=>{
        const choice=vote?.personaje??vote;
        if(typeof choice!=='string'||!choice)return;
        const base=personal(id),row=entries.get(id);
        const profile=await read(db,base.slice(0,-1))||{};
        const b=bonuses.get(id)||{};
        if(row?.f&&row.d&&b.doble&&!profile.elegido){
          edits[base+'elegido']=code;
          b.elegido=true;
        }
        if(!profile.desamor){
          const key='k_'+normalized(choice),anterior=count(profile.intentos?.[key]);
          const next=choice===winner?0:anterior+1;
          if(next!==anterior){
            edits[base+'intentos/'+key]=next||null;
            b.intento={key,anterior};
            if(next>=5){
              edits[base+'desamor']=code;
              b.desamor=true;
            }
          }
        }
        if(Object.keys(b).length)bonuses.set(id,b);
      }));
      const n=count(prior)+1;
      edits[path]={n,fecha:date,jugadores,version:2};
      edits['actividad/cierres']=n;
      edits['actividad/premios']={ronda:code,usuarios:Object.fromEntries(bonuses)};
    }
    function restoreExtras(edits,id,b){
      if(b.intento)edits[personal(id)+'intentos/'+b.intento.key]=b.intento.anterior||null;
      for(const k of ['elegido','desamor'])if(b[k])edits[personal(id)+k]=null;
    }
    async function undoActivity(db,edits,token){
      const code=bookKey(token),path='actividad/historial/'+code;
      const [record,bonus,latest]=await Promise.all([read(db,path),read(db,'actividad/premios'),read(db,'actividad/cierres')]);
      if(!record||record.n!==latest)return;
      edits[path]=null;
      edits['actividad/cierres']=Math.max(0,record.n-1);
      edits['actividad/premios']=null;
      if(bonus?.ronda!==code)return;
      for(const [id,b] of Object.entries(bonus.usuarios||{})){
        for(const k of ['s','g','doble','rng'])if(b[k])bump(edits,id,k,-1);
        restoreExtras(edits,id,b);
        if(b.r){
          bump(edits,id,'r',-1);
          const mark='rescatadores/'+id+'/paGanado';
          if(await read(db,mark)===code)edits[mark]=null;
        }
      }
    }
    // Retirar una participación corrige su importe y el primer voto si corresponde.
    function removeChoice(data,id,edits,rescue=false,deleted=false){
      const cfg=data.config||{},token=String(cfg.reset_token||'inicial');
      const entry=data.actividad?.actual?.[id];
      const code=bookKey(token),result=data.actividad?.historial?.[code];
      function adjustFinal(user,delta){
        const item=result?.jugadores?.[user];
        if(item)edits['actividad/historial/'+code+'/jugadores/'+user]=item.pa+delta>0?{...item,pa:item.pa+delta}:null;
      }
      const prizes=data.actividad?.premios;
      const profile=data.actividad?.personal?.[id]||{};
      const b=prizes?.ronda===code?prizes.usuarios?.[id]:null;
      let deduction=0;
      if(!deleted&&b){
        if(!rescue)restoreExtras(edits,id,b);
        for(const k of rescue?['r']:['g','doble','rng','intento','elegido','desamor']){
          if(!b[k])continue;
          edits['actividad/premios/usuarios/'+id+'/'+k]=null;
          if(rates[k]){
            edits[personal(id)+k]=Math.max(0,count(profile[k])-1);
            deduction+=rates[k];
          }
        }
      }
      if(!deleted&&entry?.t===token&&entry.v){
        const {v,f,antesVoto,baseDias,...rest}=entry;
        if(!rescue&&profile.flechazo===code)edits[personal(id)+'flechazo']=null;
        if(baseDias!==undefined){
          edits[personal(id)+'jornadas']=baseDias||null;
          if(profile.goodBoy===code)edits[personal(id)+'goodBoy']=null;
        }
        rest.orden=count(entry.otraAccion)||count(antesVoto)||entry.orden;
        edits[current(id)]=score(rest)?rest:null;
        edits[personal(id)+'v']=Math.max(0,count(data.actividad.personal?.[id]?.v)-1);
        deduction+=rates.v+(f?rates.f:0);
      }
      if(deduction)adjustFinal(id,-deduction);
      if(rescue||cfg.primer_votante?.username!==id||String(cfg.primer_votante.resetToken)!==token)return;
      if(!deleted)edits['stats_usuarios/'+id+'/primer_voto_ronda']=Math.max(0,count(data.stats_usuarios?.[id]?.primer_voto_ronda)-1);
      const next=Object.entries(data.votantes||{}).filter(([u,v])=>u!==id&&v?.fecha&&Object.hasOwn(data.usuarios||{},u))
        .sort(([,a],[,b])=>a.fecha-b.fecha)[0];
      edits['config/primer_votante']=null;
      if(!next)return;
      const [uid,vote]=next;
      edits['config/primer_votante']={username:uid,usernameOriginal:vote.nombreOriginal||uid,fecha:vote.fecha,resetToken:cfg.reset_token||'inicial'};
      edits['stats_usuarios/'+uid+'/primer_voto_ronda']=count(data.stats_usuarios?.[uid]?.primer_voto_ronda)+1;
      const promoted=data.actividad?.actual?.[uid];
      if(promoted?.t===token&&promoted.v&&!promoted.f){
        edits[current(uid)+'/f']=1;
        adjustFinal(uid,rates.f);
        if(promoted.d&&prizes?.ronda===code&&prizes.usuarios?.[uid]?.doble&&!data.actividad?.personal?.[uid]?.elegido){
          edits[personal(uid)+'elegido']=code;
          edits['actividad/premios/usuarios/'+uid+'/elegido']=true;
        }
      }
    }
    function removeActivity(data,id,set){
      for(const p of ['personal','perfiles','actual','premios/usuarios']){
        const branch=p.split('/').reduce((row,k)=>row?.[k],data.actividad);
        if(Object.hasOwn(branch||{},id))set('actividad/'+p+'/'+id,null);
      }
      for(const [key,record] of Object.entries(data.actividad?.historial||{}))
        if(Object.hasOwn(record?.jugadores||{},id))set('actividad/historial/'+key+'/jugadores/'+id,null);
    }

    const roster = ['Akaoni Atsushi', 'Aldun', 'Baade', 'Baiel', 'Beernox', 'Byun Woogyu', 'Capt Locke', 'Choi Yuhee', 'Choi Yuhyun', 'Code B', 'Code K', 'Croc Nile', 'Dallawan', 'Damian', 'Fogue', 'Gandope', 'Guala', 'Hakui', 'Jeffery', 'Ju Chenhan', 'Kagekuni', 'Kantos', 'Khafka', 'Kumoyama', 'Kyrian', 'Leo von Narcis', 'Meng', 'Mikeroo', 'Model AZ', 'Muwatakha', 'Orem', 'Owlbert', 'Paddy', 'Paul the Bear', 'Racles', 'Shibahiko', 'Spunk', 'Sylas', 'Tayangsuyi', 'Thug Ed', 'Tyrantino', 'Ya Namhyun', 'Yan Jiming', 'Yorick', 'Yugo'];
    const val = async (db, path) => (await get(ref(db,path))).val();
    const inCd = (cd, time) => cd?.activo && cd.hasta > time;
    const closed = (cfg,time) => cfg.ganador_final || cfg.ganador_rescate || (cfg.fin_votacion > 0 && cfg.fin_votacion <= time);
    const sum = values => Object.values(values).reduce((n,x) => n + Number(x || 0),0);
    let offset = 0, connected$1 = false;
    const now = () => Date.now() + offset;
    function watchTime(db) { onValue(ref(db,'.info/connected'), s => { connected$1 = s.val() === true; }); return onValue(ref(db,'.info/serverTimeOffset'), snap => { offset = snap.val() || 0; }); }

    // Orden de llegada compartido entre pestañas y dispositivos. Cada conexión sólo
    // retira su propio turno si se desconecta, incluso mientras espera al anterior.
    // El SDK cancela transacciones locales superpuestas cuando otro update toca la cola.
    let localTurn = Promise.resolve();
    function roundWrite(db, prepare) {
      const result = localTurn.then(() => takeTurn(db,prepare));
      localTurn = result.catch(() => {});
      return result;
    }
    async function takeTurn(db, prepare) {
      if (!navigator.onLine || !connected$1) throw Error(tr("Sin conexión con la ronda. Volvé a intentar."));
      const queue = ref(db,'turnos_ronda');
      const entry = push(queue);
      const key = entry.key;
      const disconnect = onDisconnect(entry);
      const cleanups = [];
      let committed = false;
      let lost = false;
      try {
        await disconnect.remove();
        const turn = await runTransaction(queue, current => {
          if (!connected$1) return;
          const order = Object.values(current || {});
          return {...current,[key]:Math.max(0,...order) + 1};
        }, {applyLocally:false});
        if (!turn.committed) throw Error(tr("Se interrumpió la conexión al solicitar turno."));
        await new Promise((resolve,reject) => {
          const timer = setTimeout(() => reject(Error(tr("La ronda está ocupada. Volvé a intentar."))),15000);
          cleanups.push(() => clearTimeout(timer));
          cleanups.push(onValue(ref(db,'.info/connected'), s => {
            if (!s.val()) { lost = true; reject(Error(tr("Se interrumpió la conexión."))); }
          },reject));
          cleanups.push(onValue(queue, s => {
            const positions = s.val() || {};
            if (Object.hasOwn(positions,key) && positions[key] === Math.min(...Object.values(positions))) resolve();
          },reject));
        });
        const changes = await prepare();
        if (!changes) return false;
        if (lost || !navigator.onLine) throw Error(tr("Se interrumpió la conexión. Revisá el estado de la ronda."));
        await update(ref(db), {...changes,['turnos_ronda/'+key]:null});
        committed = true;
        return true;
      } finally {
        cleanups.forEach(stop => stop());
        if (!committed) await remove(entry).catch(() => {});
        await disconnect.cancel().catch(() => {});
      }
    }

    function audit(db, tipo, subtipo, mensaje, detalles={}) {
      return {['logs/'+push(ref(db,'logs')).key]:{tipo,subtipo,mensaje,detalles,fecha:now()}};
    }

    function rollTie(names, random=Math.random) {
      const rondas = [];
      let candidates = [...names];
      while (candidates.length > 1) {
        const tiradas = Object.fromEntries(candidates.map(name => [name,1+Math.floor(random()*6)]));
        rondas.push({ronda:rondas.length+1,candidatos:candidates,tiradas});
        const high = Math.max(...Object.values(tiradas));
        candidates = candidates.filter(name => tiradas[name] === high);
      }
      return {rondas,ganador:candidates[0],empate:names,fecha:now(),totalRondas:rondas.length};
    }

    async function finish(db,cfg,nombre,metodo,votos,rescates,existing=false,extra={}) {
      const token = roundId(cfg);
      const date = now();
      const changes = {...extra,'config/predicciones_resueltas_token':token};
      if (!existing) {
        changes['config/'+(metodo === 'rescate' ? 'ganador_rescate' : 'ganador_final')] = nombre;
        changes['config/ganador_metodo'] = metodo;
        changes['config/fin_votacion'] = cfg.fin_votacion > 0 && cfg.fin_votacion <= date ? cfg.fin_votacion : date;
        changes['config/rng_trigger_at'] = 0;
        if (cfg.auto_cd_activo) changes['cooldowns/'+nombre] = {activo:true,desde:date,hasta:date+(cfg.cd_dias || 60)*86400000,motivo:'Auto-CD al ganar por '+metodo};
      }
      const hist = 'historial/'+token+'_'+nombre;
      if (!(await val(db,hist))) changes[hist] = {ganador:nombre,metodo,fecha:date,votos:votos[nombre] || 0,votosFinales:votos,rescatesFinales:rescates,totalMiembros:cfg.total_miembros || 41,participantes:sum(votos)+sum(rescates)};
      const predictions = await val(db,'predicciones') || {};
      // El rescate que alcanza el umbral puede traer una predicción en esta misma operación.
      for(const [path,pred] of Object.entries(extra)){
        if(path.startsWith('predicciones/'))predictions[path.split('/')[1]]=pred;
      }
      for (const [user,p] of Object.entries(predictions)) {
        if (p.resetToken !== token || p.resuelta) continue;
        const stats = await val(db,'stats_usuarios/'+user) || {};
        const right = p.personaje === nombre;
        const streak = right ? count(stats.streak_actual)+1 : 0;
        const previousBest=bestStreak(stats);
        changes['predicciones/'+user] = {...p,resuelta:true,acertada:right,rachaAntes:count(stats.streak_actual),maxAntes:previousBest};
        changes['stats_usuarios/'+user+'/streak_actual'] = streak;
        changes['stats_usuarios/'+user+'/streak_maximo'] = Math.max(streak,previousBest);
        if (right) changes['stats_usuarios/'+user+'/predicciones_acertadas'] = increment(1);
      }
      if(!existing) await finishActivity(db,changes,token,nombre,metodo,date);
      return {...changes,...audit(db,metodo === 'rng' ? 'rng':'admin','resultado','Ganador por '+metodo+': '+nombre,{ganador:nombre,metodo,resetToken:token})};
    }

    function settle(db, mode, expected) {
      return roundWrite(db,async () => {
        const cfg = await val(db,'config') || {};
        const time = now();
        if (roundId(cfg) !== expected || (mode !== 'close' && !closed(cfg,time))) return;
        const winner = cfg.ganador_rescate || cfg.ganador_final;
        if (winner && cfg.predicciones_resueltas_token === expected && await val(db,'historial/'+expected+'_'+winner)) return;
        const [votes,cd,rescues] = await Promise.all(['votos','cooldowns','rescates'].map(async p=>await val(db,p) || {}));
        if (winner) return finish(db,cfg,winner,cfg.ganador_rescate ? 'rescate':cfg.ganador_metodo || 'votos',votes,rescues,true);
        const ranked = roster.filter(n => votes[n] > 0 && !inCd(cd[n],time)).sort((a,b)=>votes[b]-votes[a]);
        const tied = ranked.filter(n=>votes[n] === votes[ranked[0]]);
        if (!tied.length) return mode === 'close' ? {'config/fin_votacion':time,...audit(db,'admin','cerrar_votacion','Ronda cerrada sin votos')} : null;
        if (tied.length === 1) return finish(db,cfg,tied[0],'votos',votes,rescues);
        if (mode !== 'force' && !cfg.rng_trigger_at) return {'config/fin_votacion':cfg.fin_votacion > 0 && cfg.fin_votacion <= time ? cfg.fin_votacion:time,'config/rng_trigger_at':time+60000,...audit(db,'rng','programado','Desempate programado en un minuto')};
        if (mode !== 'force' && cfg.rng_trigger_at > time) return;
        const roll = rollTie(tied);
        roll.votosMax = votes[tied[0]];
        return {...await finish(db,cfg,roll.ganador,'rng',votes,rescues),'config/rng_resultado':roll};
      });
    }

    function reopen(db) {
      return roundWrite(db,async () => {
        const cfg = await val(db,'config') || {};
        const token = roundId(cfg);
        const winner = cfg.ganador_rescate || cfg.ganador_final;
        const changes = {'config/fin_votacion':0,'config/ganador_rescate':'','config/ganador_final':'','config/ganador_metodo':'','config/rng_resultado':null,'config/rng_trigger_at':0,'config/predicciones_resueltas_token':null};
        if (winner) {
          await undoActivity(db,changes,token);
          changes['historial/'+token+'_'+winner] = null;
          for (const [user,p] of Object.entries(await val(db,'predicciones') || {})) {
            if (p.resetToken !== token || !p.resuelta || !Object.hasOwn(p,'rachaAntes')) continue;
            changes['stats_usuarios/'+user+'/streak_actual'] = p.rachaAntes;
            changes['stats_usuarios/'+user+'/streak_maximo'] = p.maxAntes;
            if (p.acertada) changes['stats_usuarios/'+user+'/predicciones_acertadas'] = increment(-1);
            const {resuelta,acertada,rachaAntes,maxAntes,...pending} = p;
            changes['predicciones/'+user] = pending;
          }
        }
        return {...changes,...audit(db,'admin','reabrir_votacion','Ronda reabierta')};
      });
    }

    function removeFromRound(data, user, prefix, changes) {
      const cfg = data.config || {};
      const closed$1 = closed(cfg,now());
      const set = (path,value) => { changes[prefix+path] = value; };

      for (const key of ['usuarios','stats_usuarios','predicciones','votantes','rescatadores']) {
        if (Object.hasOwn(data[key] || {},user)) set(key+'/'+user,null);
      }
      if (data.roles?.lider === user) set('roles/lider',null);
      const deputies = data.roles?.sublider;
      if (deputies === user) set('roles/sublider',null);
      if (deputies && typeof deputies === 'object' && Object.hasOwn(deputies,user)) {
        set('roles/sublider/'+user,null);
      }

      if (!closed$1) {
        for (const [records,counts] of [['votantes','votos'],['rescatadores','rescates']]) {
          const choice = data[records]?.[user];
          const name = typeof choice === 'string' ? choice : choice?.personaje;
          if (name && data[counts]?.[name] > 0) set(counts+'/'+name,data[counts][name]-1);
        }
      }
      if(data.actividad)removeActivity(data,user,set);
      if(cfg.primer_votante?.username===user){
        if(closed$1)set('config/primer_votante',null);
        else {
          const promoted={};
          removeChoice(data,user,promoted,false,true);
          for(const [path,value] of Object.entries(promoted))set(path,value);
        }
      }
    }

    function accountRemoval(data, user, expected, summarize) {
      const current = data.usuarios?.[user];
      if (!current || current.creado !== expected.creado || current.nombreOriginal !== expected.nombreOriginal ||
          current.pin_hash !== expected.pin_hash) throw Error('La cuenta cambió o ya se eliminó. Revisá la lista.');
      const changes = {};
      removeFromRound(data,user,'',changes);
      for (const [key,log] of Object.entries(data.logs || {})) {
        const details = log.detalles || {};
        const oldRole = log.subtipo === 'rol_quitado' && log.mensaje?.endsWith('('+user+')');
        if (details.username===user || log.username===user || oldRole) changes['logs/'+key]=null;
      }
      for (const [key,backup] of Object.entries(data.backups || {})) {
        const prefix = 'backups/'+key+'/';
        const edits = {};
        removeFromRound(backup,user,'',edits);
        if (!Object.keys(edits).length) continue;
        // Recalcular sólo los totales de esta copia sin reescribir el resto del árbol.
        const summaryData = {...backup};
        for (const [path,value] of Object.entries(edits)) {
          changes[prefix+path]=value;
          const [parent,id] = path.split('/');
          if (!['usuarios','votantes','rescatadores','votos'].includes(parent)) continue;
          summaryData[parent]={...summaryData[parent]};
          if (value===null) delete summaryData[parent][id];
          else summaryData[parent][id]=value;
        }
        if (backup._meta) changes[prefix+'_meta/resumen']=summarize(summaryData);
      }
      return changes;
    }

    // Algunos visores móviles restringen el almacenamiento a la pestaña actual.
    function storage(name) {
      const memory = new Map();
      let native;
      try {
        native = window[name];
        native.setItem('axcend_storage_probe','1');
        native.removeItem('axcend_storage_probe');
      } catch { native = null; }
      return {
        getItem(key) {
          try { if (native) return native.getItem(key); } catch { native = null; }
          return memory.get(key) ?? null;
        },
        setItem(key,value) {
          memory.set(key,String(value));
          try { native?.setItem(key,String(value)); } catch { native = null; }
        },
        removeItem(key) {
          memory.delete(key);
          try { native?.removeItem(key); } catch { native = null; }
        }
      };
    }
    const preferences = storage('localStorage');
    storage('sessionStorage');
    async function pinDigest(text) {
      if (!globalThis.crypto?.subtle) return window.sha256(text);
      const bytes = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
      return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
    }

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const active = new Set();
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) for (const animation of active) animation.cancel();
    });

    const glass=document.getElementById('shadowCanvas').parentElement;
    const cheer=document.createElement('div');
    cheer.className='shadow-cheer'; cheer.hidden=true; cheer.setAttribute('aria-hidden','true');
    const ribbon=document.createElement('strong');
    ribbon.className='shadow-ribbon';
    ribbon.textContent=tr("Logro Obtenido");
    cheer.append(ribbon);
    const colors=['#ffcc66','#79efde','#fff4d3','#d0ee64'];
    for(let i=0;i<16;i++) {
      const piece=document.createElement('i');
      piece.style.setProperty('--lane',(5+(i*37)%90)+'%');
      piece.style.setProperty('--drift',((i%2?1:-1)*(12+(i*13)%38))+'px');
      piece.style.setProperty('--delay',(i%5)*65+'ms');
      piece.style.setProperty('--spin',((i%2?1:-1)*(105+i*17))+'deg');
      piece.style.setProperty('--paper',colors[i%colors.length]);
      cheer.append(piece);
    }
    glass.append(cheer);
    const speech=document.createElement('blockquote');
    speech.className='shadow-speech';speech.hidden=true;
    const victoryLines = new Map([
      ['Hakui',tr("En verdad que te gusta lamer mis patitas~")],
      ['Invisible Man',tr("Y dime.. a que sabe el CUM invisible?~")]
    ]);
    glass.closest('figure').append(speech);
    const reward=document.getElementById('shadowBoyfriend');
    glass.closest('figure').append(reward);
    speech.setAttribute('aria-live','polite');
    function showCharacterSpeech(solved,name,extras) {
      reward.hidden=extras!==extraLines.length;
      speech.hidden=!solved && !extras;
      speech.textContent=extraLines[extras-1] || (solved ? (victoryLines.get(name) || tr("Así que te gusta lamer CUM~")) : '');
    }

    let timeout=0;
    function endCheer() { clearTimeout(timeout);cheer.hidden=true; }
    function celebrateShadow() {
      if (document.hidden || !glass.getClientRects().length) return;
      endCheer();cheer.hidden=false;
      timeout=setTimeout(endCheer,reducedMotion.matches?2500:2800);
    }

    // Las frases dependen de la ronda y del momento del juego, nunca del personaje.
    const lines = {
      start:[tr("¿Te animás a romper el hielo con la lengua?"), tr("Ese vidrio pide un lengüetazo. ¿Quién se atreve?"), tr("Acercate un poquito. El primer movimiento es tuyo.")],
      waiting:[tr("¿Te quedaste con ganas de seguir lamiendo a este macho? Mañana te espera acá."), tr("Guardate esas ganas para mañana. Él sabe esperarte."), tr("Por hoy lo dejaste con la intriga. Mañana tienen otra cita.")],
      ready:[tr("Todavía te queda lengua para otra pasada. ¿Seguís o te la jugás?"), tr("Ese vidrio aguanta otra pasada. ¿Y vos?"), tr("Te guardaste un lengüetazo. Qué lindo momento para usarlo.")],
      finalists:[tr("Quedan tres. Si te quedaste con ganas, mañana podés limpiar más."), tr("Podés decir su nombre hoy o seguir lamiendo mañana."), tr("Llegaste a los tres finalistas. Mañana ese vidrio vuelve a ser tuyo.")],
      final:[tr("Ya quedó impecable. Ahora decime su nombre."), tr("A esta altura ya hay confianza. ¿Cómo se llama?"), tr("Lo tenés frente a vos. ¿Te animás a decir su nombre?")],
      missed:[tr("Ese nombre no era. Mañana tenés revancha, si te animás."), tr("Te hiciste desear. Volvé mañana a probar con otro nombre."), tr("Hoy te dejó con la duda. Mañana podés volver a jugártela.")],
      solved:[tr("Lo tenías en la punta de la lengua."), tr("Con que ya se conocían… Bien jugado."), tr("Te acordaste de su nombre. Eso suma puntos.")]
    };
    function shadowVoice(token, passes, balance, solved=false, missed=false) {
      const mood=solved?'solved':missed?'missed':glassIsClean(passes)?'final':passes===openingPasses && !balance?'finalists':passes===0 && balance?'start':balance?'ready':'waiting';
      let seed=passes;
      for(const ch of String(token)) seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0;
      return lines[mood][seed%lines[mood].length];
    }

    // Dos filtros de caja separables suavizan el retrato sin depender de filtros CSS o del navegador.
    function blurAxis(source, target, radius, width, height, vertical) {
      const lines=vertical?width:height, length=vertical?height:width;
      const stride=vertical?width*4:4, divisor=radius*2+1;
      for(let line=0;line<lines;line++) {
        const start=vertical?line*4:line*width*4;
        let r=0,g=0,b=0;
        for(let offset=-radius;offset<=radius;offset++) {
          const i=start+Math.min(length-1,Math.max(0,offset))*stride;
          r+=source[i]; g+=source[i+1]; b+=source[i+2];
        }
        for(let pos=0;pos<length;pos++) {
          const i=start+pos*stride;
          target[i]=r/divisor; target[i+1]=g/divisor; target[i+2]=b/divisor; target[i+3]=255;
          const left=start+Math.max(0,pos-radius)*stride;
          const right=start+Math.min(length-1,pos+radius+1)*stride;
          r+=source[right]-source[left]; g+=source[right+1]-source[left+1]; b+=source[right+2]-source[left+2];
        }
      }
    }

    function softenPortrait(original,destination,radius) {
      const {width,height}=original;
      const result=destination.createImageData(width,height);
      const scratch=new Uint8ClampedArray(original.data.length);
      blurAxis(original.data,scratch,radius,width,height,false);
      blurAxis(scratch,result.data,radius,width,height,true);
      blurAxis(result.data,scratch,radius,width,height,false);
      blurAxis(scratch,result.data,radius,width,height,true);
      destination.putImageData(result,0,0);
    }

    const portraits = new Map(JSON.parse(document.getElementById('shadowPortraits').textContent));
    const W = 256, H = 568;
    const plate = document.getElementById('shadowCanvas');
    plate.width = W; plate.height = H;
    const ctx = plate.getContext('2d');
    const coat = document.createElement('canvas');
    coat.width = W; coat.height = H;
    const ink = coat.getContext('2d',{willReadFrequently:true});
    const surface = document.createElement('canvas');
    surface.width=W; surface.height=H;
    const g=surface.getContext('2d');

    // La base es opaca incluso entre las gotas. Sólo los trazos de las pistas la perforan.
    function layer(edge, top, bottom, glow) {
      const path = new Path2D();
      path.moveTo(-10,-10); path.lineTo(410,-10);
      edge(path); path.closePath();
      const fill=g.createLinearGradient(0,0,110,bottom);
      fill.addColorStop(0,top); fill.addColorStop(.72,'#f6f4ee'); fill.addColorStop(1,glow);
      g.save(); g.fillStyle=fill; g.shadowColor='#4d677360';g.shadowBlur=9;g.shadowOffsetY=5;g.fill(path);g.restore();
      g.strokeStyle='#ffffffb3';g.lineWidth=2;g.stroke(path);
    }
    function makeSurface() {
      const base=g.createLinearGradient(0,0,400,500);
      base.addColorStop(0,'#c3d2d1');base.addColorStop(.45,'#fff9eb');base.addColorStop(1,'#a8bdc1');
      g.fillStyle=base;g.fillRect(0,0,400,500);
      layer(p=>{
        p.lineTo(410,375);p.bezierCurveTo(358,324,328,383,304,414);
        p.bezierCurveTo(281,444,280,482,256,477);p.bezierCurveTo(231,472,260,427,235,420);
        p.bezierCurveTo(194,404,165,456,136,434);p.bezierCurveTo(103,411,72,452,-10,469);
      },'#fdfcf4',480,'#d6dede');
      layer(p=>{
        p.lineTo(410,247);p.bezierCurveTo(353,198,311,252,288,275);
        p.bezierCurveTo(268,298,281,349,256,355);p.bezierCurveTo(227,361,251,296,221,299);
        p.bezierCurveTo(178,303,165,345,126,334);p.bezierCurveTo(74,316,71,373,-10,390);
      },'#fbf8ec',365,'#dfe5e0');
      layer(p=>{
        p.lineTo(410,102);p.bezierCurveTo(345,116,322,82,278,109);
        p.bezierCurveTo(225,138,236,193,205,185);p.bezierCurveTo(184,179,203,150,183,148);
        p.bezierCurveTo(151,142,138,203,103,202);p.bezierCurveTo(61,202,70,251,45,258);
        p.bezierCurveTo(17,266,36,224,-10,245);
      },'#fffdf4',254,'#dce5e2');
      // Un pliegue más corto cerca del borde deja visible la curva de la capa inferior.
      layer(p=>{
        p.lineTo(410,27);p.bezierCurveTo(372,20,357,34,340,39);
        p.bezierCurveTo(315,47,292,28,271,37);p.bezierCurveTo(252,44,252,61,238,62);
        p.bezierCurveTo(225,63,229,43,217,44);p.bezierCurveTo(197,46,184,78,155,76);
        p.bezierCurveTo(122,73,111,61,91,78);p.bezierCurveTo(76,90,76,105,61,108);
        p.bezierCurveTo(45,110,49,87,33,88);p.bezierCurveTo(17,90,8,101,-10,99);
      },'#fffef8',112,'#e0e6e2');
      // Reflejos alargados y gotas pequeñas dan volumen al glaseado.
      for(const [x,y,rx,ry,angle] of [[85,64,65,7,-.24],[263,63,34,4,-.20],[112,254,34,4,-.28],[294,380,21,3,-.38]]){
        g.save();g.translate(x,y);g.rotate(angle);g.scale(rx,ry);
        const shine=g.createRadialGradient(0,0,0,0,0,1);
        shine.addColorStop(0,'#ffffffd9');shine.addColorStop(.5,'#ffffff70');shine.addColorStop(1,'#ffffff00');
        g.fillStyle=shine;g.fillRect(-1,-1,2,2);g.restore();
      }
      for(const [x,y,r] of [[336,147,7],[349,136,3],[73,290,4],[104,398,7],[319,445,4]]){
        g.save();g.translate(x,y);g.rotate(-.4);g.scale(1,.65);
        const bead=g.createRadialGradient(-r*.3,-r*.5,.5,0,0,r);
        bead.addColorStop(0,'#ffffff');bead.addColorStop(.45,'#fbfaf0');bead.addColorStop(1,'#b6c6c6');
        g.fillStyle=bead;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill();g.restore();
      }
      g.lineCap='round';
      for (const [x,y,l] of [[42,218,22],[204,157,11],[255,316,20],[254,447,12],[331,230,13]]) {
        g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+4,y+l*.45,x-2,y+l);
        g.strokeStyle='#ffffffd4';g.lineWidth=4;g.stroke();
      }
    }
    if (g) {
      g.scale(W/400,H/500);
      makeSurface();
    }
    function hole(x,y,index,amount) {
      if (!amount) return;
      const {length,thickness}=passStyles[index];
      const direction=index%2?-1:1;
      const at=t=>[x-length+t*length*2,y+direction*(14-28*t)-Math.sin(Math.PI*t)*8];
      ink.fillStyle='#000';
      for(let k=0;k<=36;k++) {
        const t=amount*k/36,[a,b]=at(t);
        const radius=thickness*(.28+.23*Math.sin(Math.PI*t)) * Math.min(1,amount*5);
        ink.beginPath();ink.arc(a,b,radius,0,Math.PI*2);ink.fill();
      }
      return at(amount);
    }
    const coverage=document.getElementById('shadowCoverage');
    function reportClean(percent) {
      const label=percent+tr(" % limpio");
      if(coverage.textContent!==label) coverage.textContent=label;
    }
    function cleanPercent() {
      const pixels=ink.getImageData(0,0,W,H).data;
      let covered=0;
      for(let i=3;i<pixels.length;i+=4) covered+=pixels[i];
      return covered ? Math.min(99,Math.round(100*(1-covered/(255*W*H)))) : 100;
    }

    // Las franjas se unen de abajo hacia arriba. El último barrido alcanza las cuatro esquinas.
    function wipeTo(bands,progress,fromLeft) {
      if(bands<=0 || progress<=0) return;
      const top=H*(1-Math.min(bands,sweepBands)/sweepBands);
      const edge=x=>top + 9*Math.sin(x/W*Math.PI*2+.3) - 5*Math.sin(x/W*Math.PI*3);
      ink.save();
      if(progress<1) {
        const width=W*progress;
        ink.beginPath();ink.rect(fromLeft?0:W-width,0,width,H);ink.clip();
      }
      if(bands>=sweepBands) ink.clearRect(0,0,W,H);
      else {
        ink.beginPath();ink.moveTo(0,H);ink.lineTo(0,edge(0));
        for(let x=8;x<=W;x+=8) ink.lineTo(x,edge(x));
        ink.lineTo(W,H);ink.closePath();ink.fill();
      }
      ink.restore();
    }
    const softened=document.createElement('canvas');
    softened.width=W;softened.height=H;
    const buffer=softened.getContext('2d',{willReadFrequently:true});
    let original=null,blurRadius=0;
    function paintPortrait(target,image,width,height){
      const scale=Math.min(width/image.naturalWidth,height/image.naturalHeight);
      target.drawImage(image,(width-image.naturalWidth*scale)/2,(height-image.naturalHeight*scale)/2,image.naturalWidth*scale,image.naturalHeight*scale);
    }
    let version=0, raf=0, cachedSource='', portrait=null, ready=false, repaint=()=>{};
    // Acerca cada pasada a una zona visible del nuevo splash si hay margen transparente.
    function cluePoints(pixels, details) {
      return details.map(([x,y])=>{
        const tx=x*W/100, ty=y*H/100;
        let best=Infinity, point=[x,y];
        for(let row=3;row<H;row+=6) for(let col=3;col<W;col+=6) {
          if(pixels.data[(row*W+col)*4+3]<200) continue;
          const distance=(col-tx)**2+(row-ty)**2;
          if(distance<best) {best=distance;point=[col*100/W,row*100/H];}
        }
        return point;
      });
    }
    let alpha=null, points=[], pointsEdition=null;
    function drawGlass(name, count, solved, sweep=false, edition=2, extras=0) {
      const src=portraits.get(name) || '';
      const ticket=++version;
      showCharacterSpeech(solved,name,extras);
      coverage.dataset.count=String(count);
      if(!solved || src!==cachedSource) endCheer();
      cancelAnimationFrame(raf);
      const tongue=document.getElementById('glassTongue');
      tongue.hidden=true;
      if (!ctx || !ink || !g || !buffer) return;
      if (src!==cachedSource) {
        cachedSource=src;ready=false;portrait=null;
        original=null;alpha=null;pointsEdition=null;blurRadius=0;
        if (src) {
          const image=new Image(); portrait=image;
          image.onload=()=>{
            if(portrait!==image) return;
            buffer.clearRect(0,0,W,H);
            paintPortrait(buffer,image,W,H);
            alpha=buffer.getImageData(0,0,W,H);
            buffer.save();buffer.globalCompositeOperation='destination-over';
            buffer.fillStyle='#20272d';buffer.fillRect(0,0,W,H);buffer.restore();
            original=buffer.getImageData(0,0,W,H);
            ready=true;repaint();
          };
          image.onerror=()=>{if(portrait===image) cachedSource='';};
          image.src=src;
        }
      }
      function paint(progress=1) {
        if(ticket!==version) return;
        ctx.fillStyle='#20272d';ctx.fillRect(0,0,W,H);
        if (ready && (solved || (glassIsClean(count) && progress===1))) {
          ctx.putImageData(original,0,0);reportClean(100);return;
        }
        if (ready && original && count>0) {
          if(count>openingPasses) ctx.putImageData(original,0,0);
          else {
            const radius=passStyles[count-1].blur;
            if (blurRadius!==radius) {
              softenPortrait(original,buffer,radius);
              blurRadius=radius;
            }
            ctx.drawImage(softened,0,0);
          }
        }
        ink.globalCompositeOperation='source-over';ink.clearRect(0,0,W,H);ink.drawImage(surface,0,0);
        ink.globalCompositeOperation='destination-out';ink.strokeStyle='#000';
        if(alpha && pointsEdition!==edition) {
          points=cluePoints(alpha,stages(name,edition));pointsEdition=edition;
        }
        ink.save();ink.scale(W/400,H/500);
        for(let i=0;ready && i<count && i<points.length;i++) {
          const tip=hole(points[i][0]*4,points[i][1]*5,i,i===count-1?progress:1);
          if (tip && progress<1 && i===count-1) {
            tongue.hidden=false;tongue.style.left=(tip[0]/4)+'%';tongue.style.top=(tip[1]/5)+'%';
          }
        }
        ink.restore();
        if (count>openingPasses) {
          const band=count-openingPasses, fromLeft=band%2===1;
          wipeTo(band-1,1,fromLeft);
          wipeTo(band,progress,fromLeft);
          if (progress<1) {
            tongue.hidden=false;
            tongue.style.left=(100*(fromLeft?progress:1-progress))+'%';
            tongue.style.top=band>sweepBands?'50%':(100*(1-(band-.5)/sweepBands))+'%';
          }
        }
        ctx.drawImage(coat,0,0);
        if(progress===1) reportClean(count ? cleanPercent() : 0);
      }
      repaint=()=>paint(1);
      if (!sweep || reducedMotion.matches || !count || solved || document.hidden) { paint(); return; }
      const start=performance.now();
      const tick=time=>{
        if(ticket!==version) return;
        const t=reducedMotion.matches?1:Math.max(0,Math.min(1,(time-start)/620));
        paint(1-(1-t)**2);
        if(t<1) raf=requestAnimationFrame(tick);else tongue.hidden=true;
      };
      paint(0);raf=requestAnimationFrame(tick);
    }

    // La práctica vive en esta pestaña y usa el mismo vidrio y las mismas pasadas que la arena.
    function startPractice() {
      const byId=id=>document.getElementById(id);
      const select=byId('practiceCharacter'), guess=byId('practiceGuess');
      for(const name of names) select.add(new Option(name,name));
      select.value='Tyrantino';
      let edition=2, passes=0, extras=0, solved=false, attempt='', suspectsKey='';
      function draw(sweep=false) {
        const name=select.value, token='práctica';
        const key=name+'|'+edition+'|'+(passes>=openingPasses);
        if (key!==suspectsKey) {
          const previous=guess.value;
          const choices=suspects(token,name,edition,passes);
          guess.replaceChildren(new Option('Elegí un sospechoso…',''));
          for(const choice of choices) guess.add(new Option(choice,choice));
          guess.value=choices.includes(previous)?previous:'';
          suspectsKey=key;
        }
        byId('practiceMeter').textContent=solved?'Identidad revelada':passLabel(passes);
        byId('practiceVoice').textContent=shadowVoice(token,passes,passes===0?1:0,solved);
        byId('practiceLick').disabled=extras>=extraLines.length;
        guess.disabled=solved;
        byId('practiceSend').disabled=solved || !guess.value;
        byId('practiceResult').textContent=attempt;
        byId('shadowCanvas').setAttribute('aria-label',solved?'Retrato de '+name:'Vidrio de práctica con '+passes+' pasadas');
        drawGlass(name,passes,solved,sweep,edition,extras);
      }
      function restart() {
        passes=0;extras=0;solved=false;attempt='';guess.value='';draw();
      }
      select.addEventListener('change',restart);
      byId('practiceReset').addEventListener('click',restart);
      byId('practiceLick').addEventListener('click',()=>{
        if (extras>=extraLines.length) return;
        if (fullyRevealed({acertado:solved,pistas:passes})) extras++;
        else passes++;
        attempt='';draw(true);
      });
      guess.addEventListener('change',()=>{byId('practiceSend').disabled=solved || !guess.value;});
      byId('practiceForm').addEventListener('submit',e=>{
        e.preventDefault();
        if (!guess.value || solved) return;
        solved=guess.value===select.value;
        attempt=solved?'Acertaste. Era '+select.value+'.':'Ese nombre no era. Podés probar otro ahora.';
        draw();
        if (solved) celebrateShadow();
      });
      restart();
      return next=>{if (edition!==next) {edition=next;restart();}};
    }

    const config = {
      apiKey:'AIzaSyBaKgNmCCTdFoE2YkU1B4a8AjnwwGFeBJ4',
      authDomain:'axcend-votemascot-fcced.firebaseapp.com',
      databaseURL:'https://axcend-votemascot-fcced-default-rtdb.firebaseio.com',
      projectId:'axcend-votemascot-fcced',
      storageBucket:'axcend-votemascot-fcced.storage.app',
      messagingSenderId:'2042810164',appId:'1:2042810164:web:8880abb1729053ca8a1f61'
    };
    const db = getDatabase(initializeApp(config));
    if (config.projectId === 'demo-woofia') connectDatabaseEmulator(db,'127.0.0.1',19141);
    function safeHTML(value) { return DOMPurify.sanitize(value,{USE_PROFILES:{html:true},FORBID_TAGS:['form','style','iframe','object','embed']}); }
    function escapeHTML(value) { return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]); }
    const notice = document.createElement('div');
    notice.className = 'network-note';
    notice.setAttribute('role','status');
    notice.hidden = true;
    document.body.prepend(notice);
    const detail = document.createElement('span');
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = tr("Reintentar");
    notice.append(detail,retry);
    let connected = false, configIssue = '', timer, firstTry;
    function setNotice(message) {
      detail.textContent = message;
      notice.hidden = !message;
      document.dispatchEvent(new Event('roundconnection'));
    }
    function showOffline() {
      if (connected) return;
      const message = document.getElementById('grid')
        ? tr("Sin conexión con la ronda. Podés recorrer los campeones mientras se restablece.")
        : 'Sin conexión con la ronda. Revisá la conexión para usar el panel.';
      setNotice(message);
    }
    function reconnect() {
      clearTimeout(firstTry);
      clearTimeout(timer);
      setNotice(tr("Reintentando la conexión con la ronda…"));
      // Puede no haber un segundo cambio a «desconectado» si la primera conexión falló.
      timer = setTimeout(showOffline, 4000);
      goOffline(db);
      goOnline(db);
    }
    // Un único reintento si el primer transporte no respondió. Una conexión ya
    // establecida queda a cargo del SDK para no cortar operaciones en curso.
    firstTry = setTimeout(() => {
      if (!connected && navigator.onLine !== false && !configIssue) reconnect();
    }, 6500);
    onValue(ref(db,'.info/connected'), snapshot => {
      connected = snapshot.val() === true;
      clearTimeout(timer);
      if (connected) {
        clearTimeout(firstTry);
        setNotice(configIssue);
      } else {
        timer = setTimeout(showOffline, 1800);
      }
    });
    retry.addEventListener('click', () => {
      reconnect();
    });

    watchTime(db);
    // Una lectura pública mantiene el estado de conexión vigente en la pantalla de acceso.
    onValue(ref(db,'config/total_miembros'),()=>{},()=>{});





      let isAdmin = false;
      let hasRoundConfig = false;
      let finVotacion = 0;
      let totalMiembros = 41;
      let resetTokenActual = "";
      let cooldownsActuales = {};
      let rescatesActuales = {};
      let votosActuales = {};
      let votantesActuales = {};
      let rescatadoresActuales = {};
      let historialActual = {};
      let ganadorRescateActual = "";
      let ganadorFinalActual = "";
      let ganadorMetodoActual = "";
      let rngTriggerAt = 0;
      let logsCache = [];
      let filtroLogs = "all";

      let rolesActuales = { lider: "", sublider: "" };
      let prediccionesActuales = {};
      let statsUsuarios = {};
      let premiosActividad = {};
      let primerVotanteConfig = null;
      let backupsCache = {};
      let mantenimientoActivo = false;
      let usuariosCache = {};

      const votosRevelados = new Set();
      const rescatesRevelados = new Set();


      function aplicarTema() {
        const saved = preferences.getItem("axcend_admin_theme");
        if (saved === "light") document.body.classList.add("light");
        else if (saved === "dark") document.body.classList.remove("light");

      }
      window.toggleTheme = function() {
        document.body.classList.toggle("light");
        preferences.setItem("axcend_admin_theme", document.body.classList.contains("light") ? "light" : "dark");
      };
      aplicarTema();

      async function agregarLog(tipo, subtipo, mensaje, detalles = {}) {
        try { await push(ref(db, 'logs'), { tipo, subtipo, fecha: Date.now(), mensaje, detalles }); }
        catch (e) { console.warn('No se pudo guardar log:', e); }
      }

      function formatearFechaHora(ts) {
        const d = new Date(ts);
        const dd = String(d.getDate()).padStart(2,'0');
        const mm = String(d.getMonth()+1).padStart(2,'0');
        const yy = String(d.getFullYear()).slice(-2);
        const hh = String(d.getHours()).padStart(2,'0');
        const mi = String(d.getMinutes()).padStart(2,'0');
        return `${dd}/${mm}/${yy} ${hh}:${mi}`;
      }

      const normalizarUsername = normalized;
      const subscriptions = [];
      function listen(...args) { subscriptions.push(onValue(...args)); }

      const auditTypes = new Map([
        ['voto','Voto'], ['rescate','Rescate'], ['cd','Cooldown'], ['rng','Dados'],
        ['admin','Administración'], ['prediccion','Predicción']
      ]);
      const dayFormat = new Intl.DateTimeFormat('es-AR',{day:'numeric',month:'long',year:'numeric'});
      const timeFormat = new Intl.DateTimeFormat('es-AR',{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
      const searchKey = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
      const logList = document.getElementById('logsList');
      const logSearch = document.getElementById('logSearch');

      function cargarLogs() {
        listen(query(ref(db,'logs'),orderByKey(),limitToLast(100)), snap => {
          logsCache = Object.entries(snap.val() || {}).map(([key,value]) => {
            const entry = typeof value === 'string' ? {mensaje:value} : value || {};
            const type = entry.subtipo === 'prediccion' ? 'prediccion' : entry.tipo || 'admin';
            const label = auditTypes.get(type) || String(type);
            const rawTime = Number(entry.fecha);
            const time = rawTime > 0 && Number.isFinite(new Date(rawTime).getTime()) ? rawTime : 0;
            return {key,entry,type,label,time,search:searchKey([label,entry.subtipo,entry.mensaje,JSON.stringify(entry.detalles)].join(' '))};
          }).sort((a,b)=>b.time-a.time || b.key.localeCompare(a.key));
          renderLogs();
        },() => {
          logsCache = [];
          logList.textContent = 'No se pudo leer el registro.';
          document.getElementById('logCount').textContent = '';
        });
      }

      function logNode(tag,className,text) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (text != null) el.textContent = text;
        return el;
      }

      function renderLogs() {
        const query = searchKey(logSearch.value.trim());
        const visible = logsCache.filter(log =>
          (filtroLogs === 'all' || log.type === filtroLogs) && log.search.includes(query)
        );
        const open = new Set(Array.from(logList.querySelectorAll('details[open]'),el=>el.closest('article').dataset.key));
        const content = document.createDocumentFragment();
        let group, previousDay;
        for (const {key,entry,type,label,time} of visible) {
          const day = time ? dayFormat.format(time) : 'Sin fecha';
          if (day !== previousDay) {
            group = logNode('section','log-day');
            group.append(logNode('h3','',day));
            content.append(group);
            previousDay = day;
          }
          const row = logNode('article','log-item log-'+(auditTypes.has(type) ? type : 'otro'));
          row.dataset.key = key;
          const at = logNode('time','',time ? timeFormat.format(time) : '—');
          if (time) at.dateTime = new Date(time).toISOString();
          const main = logNode('div','event-main');
          main.append(logNode('div','log-mensaje',entry.mensaje || String(entry.subtipo || label).replaceAll('_',' ')));
          const fields = entry.detalles && typeof entry.detalles === 'object' ? Object.entries(entry.detalles) : [];
          if (entry.subtipo && entry.subtipo !== type) fields.unshift(['acción',String(entry.subtipo).replaceAll('_',' ')]);
          if (fields.length) {
            const details = logNode('details');
            const properties = logNode('dl','log-properties');
            for (const [name,value] of fields) {
              const pair = logNode('div');
              const title = name.replace(/([a-z])([A-Z])/g,'$1 $2').replaceAll('_',' ');
              const data = logNode('dd');
              if (value !== null && typeof value === 'object') data.append(logNode('pre','',JSON.stringify(value,null,2)));
              else data.textContent = value == null ? '—' : String(value);
              pair.append(logNode('dt','',title),data);
              properties.append(pair);
            }
            details.open = open.has(key);
            details.append(logNode('summary','','Ver detalles'),properties);
            main.append(details);
          }
          const removeButton = logNode('button','log-del','Eliminar');
          removeButton.type = 'button';
          removeButton.dataset.key = key;
          removeButton.setAttribute('aria-label','Eliminar evento · '+(entry.mensaje || label));
          row.append(at,logNode('span','event-category',label),main,removeButton);
          group.append(row);
        }
        const count=visible.length;
        document.getElementById('logCount').textContent = count+' '+(count===1 ? 'evento' : 'eventos');
        if (!count) content.append(logNode('p','log-empty',logsCache.length ? 'Ningún evento coincide con los filtros.' : 'Todavía no hay actividad registrada.'));
        logList.replaceChildren(content);
      }
      logSearch.addEventListener('input',renderLogs);
      document.querySelector('.logs-filters').addEventListener('click',event=>{
        const filter=event.target.closest('[data-filtro]');
        if (!filter) return;
        filtroLogs=filter.dataset.filtro;
        for(const button of document.querySelectorAll('[data-filtro]')) button.setAttribute('aria-pressed',String(button===filter));
        renderLogs();
      });
      logList.addEventListener('click',async event=>{
        const button=event.target.closest('.log-del');
        if (!button || !isAdmin || !confirm('¿Eliminar este evento del registro?')) return;
        try { await remove(ref(db,'logs/'+button.dataset.key)); }
        catch { alert('No se pudo eliminar el evento. Volvé a intentar.'); }
      });


      document.getElementById('btnLimpiarLogs').addEventListener('click', async () => {
        if (!isAdmin) return;
        if (!confirm('⚠️ ¿Borrar TODOS los logs?')) return;
        if (!confirm('¿Estás seguro?')) return;
        await remove(ref(db, 'logs'));
        await agregarLog('admin', 'logs_limpiados', '🧹 Se limpiaron todos los logs', {});
      });


      function tsToLocalInput(ts) {
        const d = new Date(ts);
        const off = d.getTimezoneOffset() * 60000;
        return new Date(d.getTime() - off).toISOString().slice(0, 16);
      }
      function formatearFechaBonita(ts) {
        return new Date(ts).toLocaleString("es-ES", {
          day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit"
        });
      }

      function estaEnCdAdmin(nombre) {
        const cd = cooldownsActuales[nombre];
        return !!(cd && cd.activo && cd.hasta > Date.now());
      }
      function votacionCerrada() { return finVotacion > 0 && now() >= finVotacion; }
      function calcularRanking() {
        return Object.entries(votosActuales).filter(([n]) => !estaEnCdAdmin(n))
          .map(([n, v]) => ({ nombre: n, votos: v || 0 }))
          .filter(x => x.votos > 0).sort((a, b) => b.votos - a.votos);
      }
      function obtenerEmpate() {
        const r = calcularRanking();
        if (r.length < 2) return null;
        const max = r[0].votos;
        const emp = r.filter(x => x.votos === max);
        if (emp.length < 2) return null;
        return { empatados: emp, maxVotos: max };
      }

      function getSublideresList(roles) {
        if (!roles || !roles.sublider) return [];
        const s = roles.sublider;
        if (typeof s === 'string') return s ? [s] : [];
        if (typeof s === 'object') return Object.keys(s).filter(k => s[k]);
        return [];
      }

      function tienePin(username) {
        return !!(usuariosCache[username] && usuariosCache[username].pin_hash);
      }

      async function verificarUsuarioExiste(username) {
        try {
          const snapV = await get(ref(db, `votantes/${username}`));
          if (snapV.exists()) return { ok: true, tipo: 'votante' };
          const snapR = await get(ref(db, `rescatadores/${username}`));
          if (snapR.exists()) return { ok: true, tipo: 'rescatador' };
          const snapU = await get(ref(db, `usuarios/${username}`));
          if (snapU.exists()) return { ok: true, tipo: 'usuario registrado' };
          return { ok: false, tipo: null };
        } catch (e) {
          console.warn('Error verificando usuario:', e);
          return { ok: null, tipo: null };
        }
      }

      const BACKUP_KEYS = ['votos', 'votantes', 'cooldowns', 'rescates', 'rescatadores', 'predicciones', 'stats_usuarios', 'historial', 'roles', 'config', 'usuarios', 'actividad'];

      async function crearBackup(tipo, cambios = {}) {
        let backupKey;
        await roundWrite(db, async () => {
          const datos = (await get(ref(db))).val() || {};
          if (typeof cambios === 'function') cambios=cambios(datos);
          const ts = now();
          backupKey = ts+'_'+tipo;
          const backup = Object.fromEntries(BACKUP_KEYS.filter(k => datos[k] != null).map(k => [k,datos[k]]));
          backup._meta = {version:3,fecha:ts,tipo,resumen:resumenBackup(datos)};
          const cambiosConCopia = {...cambios,['backups/'+backupKey]:backup};
          const nuevaRonda = cambios['config/reset_token'];
          if (nuevaRonda) {
            cambiosConCopia['actividad/actual']=null;
            cambiosConCopia['actividad/premios']=null;
          }
          if (nuevaRonda) cambiosConCopia['config/sombra'] = nextMystery(datos.config || {},nuevaRonda);
          const anteriores = Object.keys(datos.backups || {}).sort().reverse();
          anteriores.slice(4).forEach(k => { cambiosConCopia['backups/'+k] = null; });
          return cambiosConCopia;
        });
        await agregarLog('admin','backup_creado','Copia guardada · '+tipo,{backupKey,tipo});
        return backupKey;
      }

      function resumenBackup(datos) {
        const votos = datos.votos || {};
        const votantes = datos.votantes || {};
        const cooldowns = datos.cooldowns || {};
        const usuarios = datos.usuarios || {};
        const nVotantes = new Set([...Object.keys(votantes),...Object.keys(datos.rescatadores || {})]).size;
        const nCooldowns = Object.entries(cooldowns).filter(([_, cd]) => cd && cd.activo && cd.hasta > Date.now()).length;
        const totalVotos = Object.values(votos).reduce((a, b) => a + (b || 0), 0);
        const nUsuarios = Object.values(usuarios).filter(u => u && u.pin_hash).length;
        return { nVotantes, nCooldowns, totalVotos, nUsuarios };
      }

      async function restaurarBackup(backupKey) {
        if (!isAdmin) return;
        const backup = backupsCache[backupKey];
        if (backup && !(backup._meta?.version>=3) && !confirm('Esta copia es anterior al sistema de actividad. Restaurarla también revertirá los PA y las temporadas a la fecha de la copia. ¿Continuar?')) return;
        if (!backup) { alert("Backup no encontrado."); return; }

        const meta = backup._meta || {};
        const resumen = meta.resumen || {};
        if (!confirm(`⚠️ RESTAURAR BACKUP\n\nFecha: ${formatearFechaBonita(meta.fecha || 0)}\nTipo: ${meta.tipo || 'manual'}\n\nVotantes: ${resumen.nVotantes || 0}\nVotos totales: ${resumen.totalVotos || 0}\nCooldowns activos: ${resumen.nCooldowns || 0}\nPINs guardados: ${resumen.nUsuarios || 0}\n\nEsto REEMPLAZARÁ todo el estado actual con el del backup. Se perderán los votos/rescates/cambios hechos después de ese backup.\n\n¿Continuar?`)) return;
        if (!confirm("¿Estás TOTALMENTE seguro? Esta acción no se puede deshacer automáticamente (pero puedes crear otro backup antes).")) return;

        try {
          await crearBackup('antes_restore',datos=>{
            const fresh=datos.backups?.[backupKey];
            if (!fresh) throw Error('La copia ya no está disponible.');
            return Object.fromEntries(BACKUP_KEYS
              .filter(k=>k!=='usuarios' || fresh[k] !== undefined || fresh._meta?.version >= 2)
              .map(k=>[k,fresh[k] ?? null]));
          });
          await agregarLog('admin', 'backup_restaurado',
            `♻️ Backup restaurado (${meta.tipo || 'manual'} · ${formatearFechaBonita(meta.fecha || 0)})`,
            { backupKey, meta });

          alert('✅ Backup restaurado correctamente.\n\nSe creó un backup del estado anterior por si necesitas revertir esto.');
        } catch (e) {
          alert("❌ Error al restaurar: " + e.message);
        }
      }

      async function eliminarBackup(backupKey) {
        if (!isAdmin) return;
        if (!confirm('¿Eliminar este backup? No podrá recuperarse.')) return;
        try {
          await remove(ref(db, `backups/${backupKey}`));
          await agregarLog('admin', 'backup_eliminado', `🗑 Backup eliminado`, { backupKey });
        } catch (e) { alert("❌ " + e.message); }
      }

      function renderBackups() {
        const cont = document.getElementById('backupsList');
        const keys = Object.keys(backupsCache).sort().reverse();

        if (keys.length === 0) {
          cont.innerHTML = '<div class="backups-empty">No hay backups todavía.<br><span style="font-size:11px;opacity:.7">Se crearán automáticamente antes de cada Reset/Reinicio.</span></div>';
          return;
        }

        cont.innerHTML = safeHTML(keys.map(key => {
          const b = backupsCache[key];
          const meta = b._meta || {};
          const resumen = meta.resumen || {};
          const tipoCls = meta.tipo === 'reset_total' ? 'reset' : meta.tipo === 'reiniciar_votos' ? 'reiniciar' : 'reiniciar';
          const tipoText = meta.tipo === 'reset_total' ? 'RESET' : meta.tipo === 'reiniciar_votos' ? 'REINICIO' : meta.tipo === 'antes_restore' ? 'PRE-RESTORE' : 'MANUAL';
          const fecha = meta.fecha ? formatearFechaHora(meta.fecha) : '—';
          const pinInfo = resumen.nUsuarios ? ` · 🔐 ${resumen.nUsuarios} PINs` : '';

          return `
        <div class="backup-item">
          <div class="bi-info">
            <div class="bi-titulo">
              <span class="bi-tipo ${tipoCls}">${tipoText}</span>
              <span>${fecha}</span>
            </div>
            <div class="bi-meta">👥 ${resumen.nVotantes || 0} votantes · 🗳 ${resumen.totalVotos || 0} votos · ⏳ ${resumen.nCooldowns || 0} CDs${pinInfo}</div>
          </div>
          <div class="bi-actions">
            <button class="bi-btn restore" data-restore="${key}">Restaurar</button>
            <button class="bi-btn delete" data-delete="${key}">Eliminar</button>
          </div>
        </div>
      `;
        }).join(''));

        cont.querySelectorAll('.bi-btn.restore').forEach(btn => {
          btn.addEventListener('click', () => restaurarBackup(btn.dataset.restore));
        });
        cont.querySelectorAll('.bi-btn.delete').forEach(btn => {
          btn.addEventListener('click', () => eliminarBackup(btn.dataset.delete));
        });
      }

      document.getElementById('btnCrearBackupManual').addEventListener('click', async () => {
        if (!isAdmin) return;
        if (!confirm('¿Crear un backup manual del estado actual?')) return;
        try {
          await crearBackup('manual');
          alert('✅ Backup manual creado.');
        } catch (e) { alert("❌ " + e.message); }
      });

      function renderMantenimiento() {
        const toggle = document.getElementById('inputMantenimiento');
        const label = document.getElementById('mantStatusLabel');
        toggle.checked = mantenimientoActivo;
        if (mantenimientoActivo) {
          label.className = 'mant-status on';
          label.textContent = '🔴 ACTIVO';
        } else {
          label.className = 'mant-status off';
          label.textContent = 'DESACTIVADO';
        }
      }

      document.getElementById('inputMantenimiento').addEventListener('change', async (e) => {
        if (!isAdmin) return;
        const activar = e.target.checked;
        if (activar) {
          if (!confirm('🔧 ACTIVAR MANTENIMIENTO\n\nEl index mostrará un aviso y bloqueará el acceso a los usuarios.\n\n¿Continuar?')) {
            e.target.checked = false;
            return;
          }
        }
        try {
          await roundWrite(db,async () => ({'config/mantenimiento':activar}));
          await agregarLog('admin', activar ? 'mantenimiento_on' : 'mantenimiento_off',
            activar ? '🔧 Modo mantenimiento ACTIVADO' : '✅ Modo mantenimiento DESACTIVADO', {});
        } catch (err) {
          e.target.checked = !activar;
          alert("❌ " + err.message);
        }
      });

      document.getElementById('btnGuardarMantMsg').addEventListener('click', async () => {
        if (!isAdmin) return;
        const val = document.getElementById('inputMantMsg').value.trim();
        try {
          await set(ref(db, 'config/mantenimiento_msg'), val);
          await agregarLog('admin', 'mantenimiento_msg',
            val ? `💬 Mensaje de mantenimiento actualizado: "${val}"` : '🗑 Mensaje de mantenimiento borrado', {});
          alert(val ? "✅ Mensaje guardado." : "✅ Mensaje borrado.");
        } catch (err) { alert("❌ " + err.message); }
      });

      const loginDiv = document.getElementById("login");
      const adminDiv = document.getElementById("admin");
      const loginMsg = document.getElementById("loginMsg");
      const keywordInput = document.getElementById("keyword");

      document.getElementById("loginBtn").addEventListener("click", intentarLogin);
      keywordInput.addEventListener("keydown", (e) => { if (e.key === "Enter") intentarLogin(); });

      async function intentarLogin() {
        loginMsg.textContent = "";
        const valor = keywordInput.value.trim();
        if (!valor || isAdmin) return;
        try {
          const snap = await get(ref(db, "config/admin_key_hash"));
          if (!snap.exists()) { loginMsg.textContent = "⚠️ No hay hash configurado."; return; }
          const hashEsperado = String(snap.val()).trim().toLowerCase();
          const hashIngresado = await pinDigest(valor);
          if (hashIngresado === hashEsperado) {
            if (isAdmin) return;
            isAdmin = true;
            loginDiv.classList.add("hidden");
            adminDiv.classList.add("visible");
            iniciarPanel();
            document.querySelector('.admin-nav [aria-selected="true"]')?.focus({preventScroll:true});
          } else {
            loginMsg.textContent = "❌ Clave incorrecta.";
            keywordInput.value = "";
          }
        } catch (err) { loginMsg.textContent = "❌ Error: " + err.message; }
      }

      document.getElementById('reserveForm').addEventListener('submit',async e=>{
        e.preventDefault();
        if (!isAdmin || !hasRoundConfig) return;
        const input=document.getElementById('reserveLimit'), limit=input.valueAsNumber;
        const daily=document.getElementById('reserveDaily').valueAsNumber;
        const status=document.getElementById('reserveStatus'), save=document.getElementById('reserveSave');
        if (!Number.isSafeInteger(limit) || limit<1 || !Number.isSafeInteger(daily) || daily<1) { status.textContent='Ingresá un número entero mayor que cero.'; return; }
        if (daily>limit) { status.textContent='El máximo acumulable debe ser igual o mayor que la entrega diaria.'; return; }
        save.disabled=true; status.textContent='Guardando…';
        try {
          await roundWrite(db,async()=>{
            if (!isAdmin) throw Error('Volvé a ingresar al panel.');
            const cfg=(await get(ref(db,'config'))).val();
            if (!cfg) throw Error('No se pudo leer la configuración.');
            const previous=reserveLimit(cfg);
            if (limit===previous && daily===dailyAmount(cfg)) return;
            const changes={'config/sombra_max_lenguetazos':limit,'config/sombra_lenguetazos_diarios':daily};
            if (limit<previous) {
              const accounts=await get(ref(db,'usuarios'));
              accounts.forEach(account=>{
                if (account.child('sombra/reserva/saldo').val()>limit) changes['usuarios/'+account.key+'/sombra/reserva/saldo']=limit;
              });
            }
            const key=push(ref(db,'logs')).key;
            changes['logs/'+key]={tipo:'admin',subtipo:'reserva_misterio',mensaje:'Reserva de '+limit+' con entrega diaria de '+daily,fecha:now(),detalles:{anterior:previous,nuevo:limit,diarioAnterior:dailyAmount(cfg),diario:daily}};
            return changes;
          });
          status.textContent='Reserva guardada · '+daily+' por día, hasta '+limit+' por cuenta.';
        } catch(error) {status.textContent=error.message;}
        finally {save.disabled=false;}
      });

      const grantForm=document.getElementById('grantLicksForm');
      grantForm.addEventListener('submit',async event=>{
        event.preventDefault();
        const save=document.getElementById('grantSave'), status=document.getElementById('grantStatus');
        if (!isAdmin || save.disabled) return;
        const nameInput=document.getElementById('grantUser'), amountInput=document.getElementById('grantAmount');
        const username=normalized(nameInput.value), amount=amountInput.valueAsNumber;
        if (!username || !Number.isSafeInteger(amount) || amount<1) {
          status.textContent='Ingresá un nombre de usuario y una cantidad entera mayor que cero.';
          return;
        }
        save.disabled=true; nameInput.readOnly=true; amountInput.readOnly=true;
        status.textContent='Verificando cuenta…';
        let receipt;
        try {
          await roundWrite(db,async()=>{
            if (!isAdmin) throw Error('Volvé a ingresar al panel.');
            const account=await get(ref(db,'usuarios/'+username));
            if (!account.exists() || !(account.child('pin_hash').exists() || account.child('nombreOriginal').exists()))
              throw Error('No se encontró una cuenta registrada con ese nombre.');
            const display=account.child('nombreOriginal').val() || username;
            const previous=bonusLicks(account.child('sombra').val()), total=previous+amount;
            if (!Number.isSafeInteger(total)) throw Error('La cantidad supera el saldo admitido.');
            receipt=display+' recibió '+amount+' '+(amount===1?'lamida':'lamidas')+'. Saldo adicional: '+total+'.';
            const logKey=push(ref(db,'logs')).key;
            return {
              ['usuarios/'+username+'/sombra/lamidas_admin']:total,
              ['logs/'+logKey]:{tipo:'admin',subtipo:'agregar_lamidas',mensaje:receipt,fecha:now(),
                detalles:{username,cantidad:amount,anterior:previous,nuevo:total}}
            };
          });
          status.textContent=receipt;
          amountInput.value='';
        } catch (error) { status.textContent=error.message; }
        finally {save.disabled=false; nameInput.readOnly=false; amountInput.readOnly=false;}
      });

      function renderRoundStatus() {
        const closed = Boolean(ganadorRescateActual || ganadorFinalActual || votacionCerrada());
        const label = document.getElementById('aCerrada');
        if (!hasRoundConfig) { label.textContent='Sin datos'; label.className='round-state'; return; }
        label.textContent = closed ? 'Cerrada' : 'Abierta';
        label.className = 'round-state '+(closed ? 'closed' : 'open');
      }

      let setPracticeEdition;
      function iniciarPanel() {
        if (!setPracticeEdition) setPracticeEdition=startPractice();
        listen(ref(db, "config"), (snap) => {
          hasRoundConfig = snap.exists();
          if (!hasRoundConfig) { renderRoundStatus(); return; }
          const c = snap.val();
          setPracticeEdition(editionOf(c));
          finVotacion = c.fin_votacion || 0;
          totalMiembros = c.total_miembros || 41;
          ganadorRescateActual = c.ganador_rescate || "";
          ganadorFinalActual = c.ganador_final || "";
          ganadorMetodoActual = c.ganador_metodo || "";
          rngTriggerAt = c.rng_trigger_at || 0;
          resetTokenActual = roundId(c);
          mantenimientoActivo = c.mantenimiento === true;

          document.getElementById("aMiembros").textContent = totalMiembros;

          renderRoundStatus();
          for (const [id,value] of [['reserveLimit',reserveLimit(c)],['reserveDaily',dailyAmount(c)],['inputMiembros',totalMiembros],['inputMensaje',c.mensaje || ''],['inputCdDias',c.cd_dias || 60]]) {
            const input = document.getElementById(id);
            if (input !== document.activeElement && input.value === input.defaultValue) input.value = value;
            input.defaultValue = value;
          }
          document.getElementById("inputAutoCd").checked = c.auto_cd_activo === true;
          if (!document.getElementById('inputMantMsg').matches(':focus')) {
            document.getElementById("inputMantMsg").value = c.mantenimiento_msg || "";
          }

          document.getElementById("aGanadorRescate").textContent = ganadorRescateActual || "—";
          document.getElementById("aGanadorFinal").textContent = ganadorFinalActual
            ? ganadorFinalActual + (ganadorMetodoActual === 'rng' ? ' 🎲 (RNG)' : '')
            : "—";

          const elTrigger = document.getElementById("aRngTrigger");
          if (rngTriggerAt > 0) {
            const seg = Math.max(0, Math.ceil((rngTriggerAt - Date.now()) / 1000));
            elTrigger.textContent = seg > 0 ? `🎲 en ${seg}s` : "⏳ En curso...";
            elTrigger.className = "status-purple";
          } else {
            elTrigger.textContent = "—";
            elTrigger.className = "";
          }

          const inpF = document.getElementById("inputFecha");
          const txtF = document.getElementById("aFechaActual");
          if (c.fin_votacion && c.fin_votacion > 1) {
            if (document.activeElement !== inpF) inpF.value = tsToLocalInput(c.fin_votacion);
            txtF.textContent = formatearFechaBonita(c.fin_votacion);
          } else {
            if (document.activeElement !== inpF) inpF.value = "";
            txtF.textContent = "Sin fecha límite";
          }

          chequearEmpate();
          actualizarEmpateEstado();
          renderPredicciones();
          renderMantenimiento();
          renderPrimerVotante();
          renderCdSection();
        });

        listen(ref(db, "votantes"), (snap) => {
          votantesActuales = snap.val() || {};
          mostrarParticipacion();
          renderPersonasList();
        });
        listen(ref(db, "rescatadores"), (snap) => {
          rescatadoresActuales = snap.val() || {};
          mostrarParticipacion();
          renderPersonasList();
        });
        listen(ref(db, "cooldowns"), (snap) => {
          cooldownsActuales = snap.val() || {};
          renderCdSection(); chequearEmpate();
        });
        listen(ref(db, "rescates"), (snap) => {
          rescatesActuales = snap.val() || {};
          renderCdSection();
        });
        listen(ref(db, "votos"), (snap) => {
          votosActuales = snap.val() || {};
          chequearEmpate();
        });
        listen(ref(db, "historial"), (snap) => {
          historialActual = snap.val() || {};
          renderStats();
        });
        listen(ref(db, "roles"), (snap) => {
          rolesActuales = snap.val() || { lider: "", sublider: "" };
          renderRoles(); renderPersonasList();
        });
        listen(ref(db, "predicciones"), (snap) => {
          prediccionesActuales = snap.val() || {};
          renderPredicciones();
        });
        listen(ref(db,'actividad/personal'),snap=>{
          premiosActividad=snap.val()||{};
          renderPersonasList();
        });
        listen(ref(db, "stats_usuarios"), (snap) => {
          statsUsuarios = snap.val() || {};
          renderPredicciones(); renderPersonasList();
        });
        listen(ref(db, "config/primer_votante"), (snap) => {
          primerVotanteConfig = snap.val() || null;
          renderPrimerVotante();
          renderPersonasList();
        });
        listen(ref(db, "backups"), (snap) => {
          backupsCache = snap.val() || {};
          renderBackups();
        });
        listen(ref(db, "usuarios"), (snap) => {
          usuariosCache = snap.val() || {};
          renderUsuariosPin();
          renderPersonasList();
        });

        cargarLogs();
      }

      function mostrarParticipacion() { document.getElementById("aVotantes").textContent = new Set([...Object.keys(votantesActuales),...Object.keys(rescatadoresActuales)]).size; }
      function renderPrimerVotante() {
        const el = document.getElementById('aPrimerVotante');
        if (!primerVotanteConfig || primerVotanteConfig.resetToken !== resetTokenActual) {
          el.textContent = "—";
          el.style.removeProperty("color");
          return;
        }
        const nombre = (votantesActuales[primerVotanteConfig.username] && votantesActuales[primerVotanteConfig.username].nombreOriginal)
          || primerVotanteConfig.usernameOriginal
          || primerVotanteConfig.username;
        el.textContent = `🌟 ${nombre}`;
        el.style.color = "var(--accent)";
        el.style.fontWeight = "700";
      }

      function renderUsuariosPin() {
        const cont = document.getElementById('usuariosPinList');
        const counter = document.getElementById('usuariosPinCounter');
        if (!cont) return;

        const entries = Object.entries(usuariosCache).filter(([,v]) => v && (v.pin_hash || v.nombreOriginal || v.creado));
        if (entries.length === 0) {
          cont.innerHTML = '<div class="usuarios-pin-empty">Todavía no hay cuentas registradas.</div>';
          if (counter) counter.innerHTML = '';
          return;
        }
        entries.sort((a, b) => (b[1].creado || 0) - (a[1].creado || 0));
        cont.innerHTML = safeHTML(entries.map(([username, u]) => {
          const nombre = u.nombreOriginal || username;
          const fecha = u.creado ? formatearFechaHora(u.creado) : '—';
          return `
        <div class="usuario-pin-item">
          <div class="upi-info">
            <div class="upi-name">🔐 ${escapeHTML(nombre)} <span class="upi-meta">(${escapeHTML(username)})</span></div>
            <div class="upi-fecha">Creado: ${fecha}</div>
          </div>
          <div class="account-actions">
          <button class="upi-btn-reset" data-reset-pin="${escapeHTML(username)}" title="Resetear PIN (conserva votos, medallas y stats)" aria-label="Restablecer PIN de ${escapeHTML(nombre)}" ${u.pin_hash ? '' : 'disabled'}>🔄</button>
          <button type="button" class="account-remove" data-remove-account="${escapeHTML(username)}" aria-label="Eliminar cuenta de ${escapeHTML(nombre)}">Eliminar</button>
          </div>
        </div>
      `;
        }).join(''));

        cont.querySelectorAll('[data-reset-pin]').forEach(btn => {
          btn.addEventListener('click', () => resetearPin(btn.dataset.resetPin));
        });

        if (counter) counter.innerHTML = safeHTML(`<b>${entries.length}</b> usuario${entries.length !== 1 ? 's' : ''} en el clan`);
      }

      const removeDialog = document.getElementById('removeAccountDialog');
      const removeInput = document.getElementById('removeAccountInput');
      const removeConfirm = document.getElementById('removeAccountConfirm');
      const removeError = document.getElementById('removeAccountError');
      const removeStatus = document.getElementById('removeAccountStatus');
      let selectedAccount = null;

      document.getElementById('usuariosPinList').addEventListener('click',event=>{
        const button=event.target.closest('[data-remove-account]');
        if (!isAdmin || !button) return;
        const key=button.dataset.removeAccount;
        const account=usuariosCache[key];
        if (!account) return;
        selectedAccount={key,account};
        document.getElementById('removeAccountName').textContent=account.nombreOriginal || key;
        document.getElementById('removeAccountKey').textContent=key;
        removeStatus.textContent='';
        removeInput.value='';
        removeError.textContent='';
        removeConfirm.disabled=true;
        removeDialog.showModal();
      });
      removeInput.addEventListener('input',()=>{
        removeConfirm.disabled=removeInput.value.trim()!==selectedAccount?.key;
      });
      const cancelDelete=document.getElementById('removeAccountCancel');
      cancelDelete.addEventListener('click',()=>removeDialog.close());
      removeDialog.addEventListener('cancel',event=>{ if (removeInput.disabled) event.preventDefault(); });
      removeDialog.addEventListener('close',()=>{ selectedAccount=null; });
      document.getElementById('removeAccountForm').addEventListener('submit',async event=>{
        event.preventDefault();
        if (!isAdmin || !selectedAccount || removeConfirm.disabled || removeInput.value.trim()!==selectedAccount.key) return;
        const {key,account}=selectedAccount;
        removeConfirm.disabled=cancelDelete.disabled=removeInput.disabled=true;
        removeConfirm.textContent='Eliminando…';
        try {
          await roundWrite(db,async()=>{
            const data=(await get(ref(db))).val();
            if (!isAdmin || !data?.config) throw Error('Revisá la sesión del panel.');
            const changes=accountRemoval(data,key,account,resumenBackup);
            const logKey=push(ref(db,'logs')).key;
            changes['logs/'+logKey]={tipo:'admin',subtipo:'cuenta_eliminada',mensaje:'Se eliminó una cuenta y sus datos asociados.',fecha:now()};
            return changes;
          });
          votosRevelados.delete(key);
          rescatesRevelados.delete(key);
          removeStatus.textContent='Cuenta eliminada y recuentos actualizados.';
          removeDialog.close();
        } catch (error) {
          removeError.textContent=error.message;
          removeConfirm.disabled=false;
        } finally {
          removeConfirm.textContent='Eliminar cuenta';
          cancelDelete.disabled=removeInput.disabled=false;
        }
      });

      async function resetearPin(username) {
        if (!isAdmin) return;
        const u = usuariosCache[username];
        if (!u) return;
        const nombre = u.nombreOriginal || username;
        if (!confirm(`🔄 RESETEAR PIN\n\nUsuario: "${nombre}" (${username})\n\nEsto SOLO borrará su PIN de acceso. Se conservan intactos:\n• Sus votos\n• Sus rescates\n• Sus medallas y logros\n• Su historial y estadísticas\n\nEn su próximo login deberá crear un PIN nuevo.\n\n¿Continuar?`)) return;

        try {
          await remove(ref(db, `usuarios/${username}/pin_hash`));
          await agregarLog('admin', 'pin_reseteado',
            `🔄 PIN reseteado para "${nombre}" (${username})`,
            { username, nombreOriginal: nombre });
          alert(`✅ PIN de "${nombre}" reseteado.\n\nSus votos, medallas y stats se conservan.`);
        } catch (err) {
          alert("❌ " + err.message);
        }
      }

      function renderSublideres() {
        const cont = document.getElementById('sublideresList');
        const sublideres = getSublideresList(rolesActuales);
        if (sublideres.length === 0) {
          cont.innerHTML = '<div class="sublideres-empty">Sin sublíderes asignados</div>';
          return;
        }
        cont.innerHTML = safeHTML(sublideres.map(u => {
          const nombre = (votantesActuales[u] && votantesActuales[u].nombreOriginal)
            || (rescatadoresActuales[u] && rescatadoresActuales[u].nombreOriginal)
            || (usuariosCache[u] && usuariosCache[u].nombreOriginal)
            || u;
          return `
        <div class="sublider-item">
          <div class="si-name">⭐ ${escapeHTML(nombre)} <span class="si-meta">(${escapeHTML(u)})</span></div>
          <button class="si-del" data-del-sublider="${escapeHTML(u)}" title="Quitar sublider">🗑</button>
        </div>`;
        }).join(''));
        cont.querySelectorAll('[data-del-sublider]').forEach(btn => {
          btn.addEventListener('click', async () => {
            if (!isAdmin) return;
            const u = btn.dataset.delSublider;
            if (!confirm(`¿Quitar a "${u}" como Sublíder?`)) return;
            try {
              await runTransaction(ref(db,'roles/sublider'), value => {
                if (typeof value === 'string') return value === u ? null : value;
                const next = {...value}; delete next[u]; return next;
              });
              await agregarLog('admin', 'rol_quitado', `⭐ Rol de Sublíder removido (${u})`, {});
            } catch (err) { alert("❌ " + err.message); }
          });
        });
      }

      function renderRoles() {
        const infoLider = document.getElementById('liderActualInfo');
        const inputLider = document.getElementById('inputLider');

        if (rolesActuales.lider) {
          const nombre = (votantesActuales[rolesActuales.lider] && votantesActuales[rolesActuales.lider].nombreOriginal)
            || (rescatadoresActuales[rolesActuales.lider] && rescatadoresActuales[rolesActuales.lider].nombreOriginal)
            || (usuariosCache[rolesActuales.lider] && usuariosCache[rolesActuales.lider].nombreOriginal)
            || rolesActuales.lider;
          infoLider.className = 'rol-info activo';
          infoLider.innerHTML = safeHTML(`👑 Actualmente: <strong>${escapeHTML(nombre)}</strong> <span style="opacity:.7;font-size:11px">(${escapeHTML(rolesActuales.lider)})</span>`);
          if (!inputLider.matches(':focus')) inputLider.value = rolesActuales.lider;
        } else {
          infoLider.className = 'rol-info vacio';
          infoLider.textContent = 'Sin líder asignado';
          if (!inputLider.matches(':focus')) inputLider.value = '';
        }

        const btnQL = document.getElementById('btnQuitarLider');
        if (btnQL) btnQL.disabled = !rolesActuales.lider;

        renderSublideres();
      }

      async function guardarRolLider() {
        if (!isAdmin) return;
        const input = document.getElementById('inputLider');
        const rawVal = input.value.trim();
        const val = normalizarUsername(rawVal);

        if (!rawVal) {
          if (!confirm(`¿Quitar el rol de Líder?`)) return;
          try {
            await remove(ref(db, `roles/lider`));
            await agregarLog('admin', 'rol_quitado', `👑 Rol de Líder removido`, {});
          } catch (err) { alert("❌ " + err.message); }
          return;
        }

        if (val.length < 2) { alert("Username demasiado corto."); return; }

        const check = await verificarUsuarioExiste(val);
        if (check.ok === null) {
          alert("❌ Error al verificar el usuario. Intenta de nuevo.");
          return;
        }
        if (!check.ok) {
          if (!confirm(`⚠️ El usuario "${val}" NO está registrado como votante, rescatador ni usuario con PIN.\n\nPuede que hayas escrito mal el nombre.\n\n¿Asignar 👑 Líder de todas formas?`)) return;
        } else {
          if (!confirm(`Asignar 👑 Líder a "${val}"? (${check.tipo})`)) return;
        }

        try {
          await set(ref(db, `roles/lider`), val);
          await agregarLog('admin', 'rol_asignado', `👑 "${val}" ahora es Líder`, { username: val });
          alert(`✅ "${val}" es ahora Líder`);
        } catch (err) { alert("❌ " + err.message); }
      }

      async function agregarSublider() {
        if (!isAdmin) return;
        const input = document.getElementById('inputSublider');
        const rawVal = input.value.trim();
        const val = normalizarUsername(rawVal);

        if (!rawVal || val.length < 2) { alert("Username inválido."); return; }

        const snap = await get(ref(db, 'roles/sublider'));
        let current = snap.val();
        if (typeof current === 'string') current = current ? { [current]: true } : {};
        if (!current || typeof current !== 'object') current = {};
        if (current[val]) { alert(`"${val}" ya es Sublíder.`); return; }

        const check = await verificarUsuarioExiste(val);
        if (check.ok === null) {
          alert("❌ Error al verificar el usuario. Intenta de nuevo.");
          return;
        }
        if (!check.ok) {
          if (!confirm(`⚠️ El usuario "${val}" NO está registrado como votante, rescatador ni usuario con PIN.\n\n¿Agregar ⭐ Sublíder de todas formas?`)) return;
        } else {
          if (!confirm(`Agregar a "${val}" como Sublíder? (${check.tipo})`)) return;
        }

        try {
          await runTransaction(ref(db,'roles/sublider'), value => ({
            ...(typeof value === 'string' ? {[value]:true} : value),[val]:true
          }));
          await agregarLog('admin', 'rol_asignado', `⭐ "${val}" ahora es Sublíder`, { username: val });
          input.value = '';
          alert(`✅ "${val}" es ahora Sublíder`);
        } catch (err) { alert("❌ " + err.message); }
      }

      document.getElementById('btnGuardarLider').addEventListener('click', guardarRolLider);
      document.getElementById('btnGuardarSublider').addEventListener('click', agregarSublider);

      document.getElementById('btnQuitarLider').addEventListener('click', async () => {
        if (!isAdmin) return;
        if (!rolesActuales.lider) { alert('No hay líder asignado.'); return; }
        if (!confirm(`¿Quitar el rol de Líder a "${rolesActuales.lider}"?`)) return;
        try {
          await remove(ref(db, 'roles/lider'));
          await agregarLog('admin', 'rol_quitado', `👑 Rol de Líder removido (${rolesActuales.lider})`, {});
          alert('✅ Líder removido.');
        } catch (err) { alert("❌ " + err.message); }
      });

      function renderPredicciones() {
        const statsEl = document.getElementById('predStatsInfo');
        const list = document.getElementById('prediccionesList');
        if (!resetTokenActual) {
          statsEl.innerHTML = '<div class="personas-empty" style="padding:12px">Esperando datos...</div>';
          list.innerHTML = '';
          return;
        }
        const predsRonda = Object.entries(prediccionesActuales)
          .filter(([u, p]) => p && p.resetToken === resetTokenActual)
          .map(([u, p]) => ({ username: u, ...p }));
        if (predsRonda.length === 0) {
          statsEl.innerHTML = '<div class="personas-empty" style="padding:12px">Nadie ha predicho en esta ronda todavía.</div>';
          list.innerHTML = '';
          return;
        }
        const nTotal = predsRonda.length;
        const nAcertadas = predsRonda.filter(p => p.resuelta === true && p.acertada === true).length;
        const nFalladas = predsRonda.filter(p => p.resuelta === true && p.acertada === false).length;
        const nPendientes = predsRonda.filter(p => !p.resuelta).length;
        statsEl.innerHTML = safeHTML(`
      <div class="pred-stats-grid">
        <div class="pred-stat-box"><div class="psb-value">${nTotal}</div><div class="psb-label">Predicciones</div></div>
        <div class="pred-stat-box"><div class="psb-value" style="color:#4CAF50">${nAcertadas}</div><div class="psb-label">Acertadas</div></div>
        <div class="pred-stat-box"><div class="psb-value" style="color:${nPendientes > 0 ? '#a855f7' : '#ff5c5c'}">${nPendientes > 0 ? nPendientes : nFalladas}</div><div class="psb-label">${nPendientes > 0 ? 'Pendientes' : 'Falladas'}</div></div>
      </div>
    `);
        predsRonda.sort((a, b) => (b.fecha || 0) - (a.fecha || 0));
        list.innerHTML = safeHTML(predsRonda.map(p => {
          const nombre = (votantesActuales[p.username] && votantesActuales[p.username].nombreOriginal)
            || (rescatadoresActuales[p.username] && rescatadoresActuales[p.username].nombreOriginal)
            || p.username;
          const fecha = p.fecha ? formatearFechaHora(p.fecha) : '—';
          let claseExtra = 'pendiente';
          let resultHTML = '<span class="pa-result pendiente">⏳ Pendiente</span>';
          if (p.resuelta === true) {
            if (p.acertada) { claseExtra = 'acertada'; resultHTML = '<span class="pa-result acierto">✅ Acertó</span>'; }
            else { claseExtra = 'fallada'; resultHTML = '<span class="pa-result fallo">❌ Falló</span>'; }
          }
          return `
        <div class="pred-item-admin ${claseExtra}">
          <div class="pa-info">
            <div class="pa-name">${escapeHTML(nombre)} <span style="font-weight:400;color:var(--sub);font-size:11px">(${escapeHTML(p.username)})</span></div>
            <div class="pa-pred">Predijo: <b>${p.personaje}</b></div>
            <div class="pa-fecha">${fecha}</div>
          </div>
          ${resultHTML}
        </div>
      `;
        }).join(''));
      }

      function extraerDatosPersona(valor, username) {
        if (typeof valor === 'string') return { personaje: valor, nombreOriginal: username, fecha: 0 };
        return { personaje: valor.personaje || '', nombreOriginal: valor.nombreOriginal || username, fecha: valor.fecha || 0 };
      }

      function calcularRescatistaTop() {
        const arr = Object.entries(statsUsuarios).map(([u, s]) => ({ u, r: (s && s.rescates_emitidos) || 0 })).filter(x => x.r > 0);
        if (arr.length === 0) return [];
        const max = Math.max(...arr.map(x => x.r));
        return arr.filter(x => x.r === max).map(x => x.u);
      }

      function calcularBadgesPersona(username) {
        const badges = [];
        if (rolesActuales.lider === username) badges.push({ cls: 'lider', html: 'Líder' });
        const sublideres = getSublideresList(rolesActuales);
        if (sublideres.includes(username)) badges.push({ cls: 'sublider', html: 'Sublíder' });
        if (primerVotanteConfig && primerVotanteConfig.resetToken === resetTokenActual && primerVotanteConfig.username === username) {
          badges.push({ cls: 'primer-voto', html: 'Primer voto' });
        }
        const stats = statsUsuarios[username] || {};
        const pa=premiosActividad[username]||{};
        if(count(pa.g))badges.push({cls:'voto-ganador',html:'Voto ganador ×'+count(pa.g)});
        if(count(pa.doble))badges.push({cls:'doble-intuicion',html:'Doble intuición ×'+count(pa.doble)});
        if(count(pa.rng))badges.push({cls:'bendito-rng',html:'BENDITO RNG! ×'+count(pa.rng)});
        const triples=visionMedals(pa.s,stats);
        if(triples)badges.push({cls:'triple-vision',html:'Triple visión ×'+triples});
        if(count(pa.r))badges.push({cls:'rescatista',html:'Rescatista ×'+count(pa.r)});
        if ((stats.predicciones_acertadas || 0) > 0) badges.push({ cls: 'oraculo', html: `Oráculo x${stats.predicciones_acertadas}` });
        if (tienePin(username)) badges.push({ cls: 'pin', html: '🔐 PIN' });
        return badges;
      }

      function renderPersonasList() {
        const cont = document.getElementById('personasList');
        const counter = document.getElementById('personasCounter');
        const todos = [];
        Object.entries(votantesActuales).forEach(([username, valor]) => {
          const d = extraerDatosPersona(valor, username);
          todos.push({ username, tipo: 'voto', personaje: d.personaje, nombreOriginal: d.nombreOriginal, fecha: d.fecha });
        });
        Object.entries(rescatadoresActuales).forEach(([username, valor]) => {
          const d = extraerDatosPersona(valor, username);
          todos.push({ username, tipo: 'rescate', personaje: d.personaje, nombreOriginal: d.nombreOriginal, fecha: d.fecha });
        });
        const nVotantes = Object.keys(votantesActuales).length;
        const nRescatadores = Object.keys(rescatadoresActuales).length;
        if (todos.length === 0) {
          cont.innerHTML = '<div class="personas-empty">Nadie ha votado ni rescatado aún.</div>';
          counter.innerHTML = safeHTML(`<b>0</b> de ${totalMiembros} han votado · <b class="resc">0</b> rescates`);
          return;
        }
        todos.sort((a, b) => (b.fecha || 0) - (a.fecha || 0));
        const topRescatistas = calcularRescatistaTop();
        cont.innerHTML = safeHTML(todos.map(p => {
          const set = p.tipo === 'rescate' ? rescatesRevelados : votosRevelados;
          const revelado = set.has(p.username) ? ' revealed' : '';
          const claseExtra = p.tipo === 'rescate' ? ' rescate-item' : '';
          const accion = p.tipo === 'rescate' ? '🔥 Rescató a:' : '🗳 Votó por:';
          const fecha = p.fecha ? formatearFechaHora(p.fecha) : '—';
          const badges = calcularBadgesPersona(p.username);
          if (topRescatistas.includes(p.username)) {
            const r = (statsUsuarios[p.username] && statsUsuarios[p.username].rescates_emitidos) || 0;
            if (r > 0) badges.push({ cls: 'support', html: `Más rescates (${Number(r)})` });
          }
          const badgesHTML = badges.map(b => `<span class="badge-mini ${b.cls}"${b.cls==='pin'?'':' data-medal="'+b.cls+'"'}>${b.html}</span>`).join('');
          return `
        <div class="persona-item${claseExtra}">
          <div class="p-info">
            <div class="p-name">${escapeHTML(p.nombreOriginal)}<span class="p-meta">(${escapeHTML(p.username)})</span>${badgesHTML}</div>
            <div class="p-vote${revelado}" data-reveal-user="${escapeHTML(p.username)}" data-reveal-tipo="${escapeHTML(p.tipo)}" title="Clic para ${revelado ? 'ocultar' : 'revelar'}">
              ${accion} <span class="p-vote-blurred" data-real="${escapeHTML(p.personaje || '—')}"></span>
            </div>
            <div class="p-fecha">${fecha}</div>
          </div>
          <button class="p-del" data-del-user="${escapeHTML(p.username)}" data-del-tipo="${escapeHTML(p.tipo)}" title="Eliminar ${p.tipo === 'rescate' ? 'rescate' : 'voto'}">Eliminar</button>
        </div>`;
        }).join(''));

        cont.querySelectorAll('.p-vote[data-reveal-user]').forEach(el => {
          el.addEventListener('click', (ev) => {
            if (ev.target.closest('.p-del')) return;
            const username = el.dataset.revealUser;
            const tipo = el.dataset.revealTipo;
            const set = tipo === 'rescate' ? rescatesRevelados : votosRevelados;
            if (el.classList.toggle('revealed')) set.add(username);
            else set.delete(username);
          });
        });
        cont.querySelectorAll('.p-del').forEach(btn => {
          btn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            const username = btn.dataset.delUser;
            const tipo = btn.dataset.delTipo;
            if (tipo === 'rescate') eliminarRescatador(username);
            else eliminarVotante(username);
          });
        });
        counter.innerHTML = safeHTML(`<b>${nVotantes}</b> de ${totalMiembros} han votado · <b class="resc">${nRescatadores}</b> rescate${nRescatadores !== 1 ? 's' : ''}`);
      }

      // Al corregir un voto no hace falta descargar todas las copias ni los PIN.
      async function datosCorreccion() {
        const read=async path=>(await get(ref(db,path))).val()||{};
        const [config,votantes,stats_usuarios,actual,personal,premios]=await Promise.all([
          read('config'),read('votantes'),read('stats_usuarios'),read('actividad/actual'),read('actividad/personal'),read('actividad/premios')
        ]);
        const book=bookKey(roundId(config));
        const result=await read('actividad/historial/'+book);
        const usuarios=Object.fromEntries(Object.keys(votantes).filter(k=>Object.hasOwn(usuariosCache,k)).map(k=>[k,true]));
        return {config,votantes,stats_usuarios,usuarios,actividad:{actual,premios,personal,historial:{[book]:result}}};
      }

      async function eliminarVotante(username) {
        if (!isAdmin) return;
        const v = votantesActuales[username];
        if (!v) return;
        const d = extraerDatosPersona(v, username);
        const personaje = d.personaje;
        if (!confirm(`¿Eliminar el voto de "${d.nombreOriginal}"?\n\nPersonaje votado: ${personaje || '—'}\n\nEsto liberará su nombre y restará 1 voto a ese personaje.`)) return;
        try {
          await roundWrite(db,async () => {
            const path = 'votantes/'+username;
            const current = (await get(ref(db,path))).val();
            if (!current) return;
            const name = extraerDatosPersona(current,username).personaje;
            const changes = {[path]:null};
            if (name) {
              const countPath = 'votos/'+name;
              changes[countPath] = Math.max(0,((await get(ref(db,countPath))).val() || 0)-1);
            }
            const snapshot=await datosCorreccion();
            removeChoice(snapshot,username,changes,false);
            return changes;
          });
          votosRevelados.delete(username);
          await agregarLog('voto', 'voto_eliminado',
            `🗑 Admin eliminó el voto de "${d.nombreOriginal}" (${username}) que votó por "${personaje}"`,
            { username, nombreOriginal: d.nombreOriginal, personaje });
          alert('✅ Voto eliminado.');
        } catch (e) { alert('❌ ' + e.message); }
      }

      async function eliminarRescatador(username) {
        if (!isAdmin) return;
        const r = rescatadoresActuales[username];
        if (!r) return;
        const d = extraerDatosPersona(r, username);
        const personaje = d.personaje;
        if (!confirm(`¿Eliminar el rescate de "${d.nombreOriginal}"?\n\nPersonaje rescatado: ${personaje || '—'}\n\nEsto liberará su nombre y restará 1 rescate a ese personaje.`)) return;
        try {
          await roundWrite(db,async () => {
            const path = 'rescatadores/'+username;
            const current = (await get(ref(db,path))).val();
            if (!current) return;
            const name = extraerDatosPersona(current,username).personaje;
            const changes = {[path]:null};
            if (name) {
              const countPath = 'rescates/'+name;
              changes[countPath] = Math.max(0,((await get(ref(db,countPath))).val() || 0)-1);
            }
            const snapshot=await datosCorreccion();
            removeChoice(snapshot,username,changes,true);
            return changes;
          });
          rescatesRevelados.delete(username);
          await agregarLog('rescate', 'rescate_eliminado',
            `🗑 Admin eliminó el rescate de "${d.nombreOriginal}" (${username}) que rescató a "${personaje}"`,
            { username, nombreOriginal: d.nombreOriginal, personaje });
          alert('✅ Rescate eliminado.');
        } catch (e) { alert('❌ ' + e.message); }
      }

      function renderCdSection() {
        const disponibles = [];
        const enCd = [];
        roster.forEach(nombre => {
          const cd = cooldownsActuales[nombre];
          const activo = cd && cd.activo && cd.hasta > Date.now();
          if (activo) enCd.push({ nombre, cd });
          else disponibles.push(nombre);
        });
        const gridDisp = document.getElementById("cdDisponibles");
        const selected = new Set([...gridDisp.querySelectorAll("input:checked")].map(i => i.value));
        if (disponibles.length === 0) {
          gridDisp.innerHTML = '<div class="personas-empty" style="grid-column:1/-1;padding:12px">Todos los personajes están en CD.</div>';
        } else {
          gridDisp.innerHTML = safeHTML(disponibles.map(nombre => `
        <label class="cd-item">
          <input type="checkbox" value="${escapeHTML(nombre)}">
          <span class="nombre">${escapeHTML(nombre)}</span>
        </label>
      `).join(''));
        }
        gridDisp.querySelectorAll("input").forEach(i => { i.checked = selected.has(i.value); });
        const listaActivos = document.getElementById("cdActivos");
        const umbral = Math.ceil(totalMiembros / 2);
        if (enCd.length === 0) {
          listaActivos.innerHTML = '<div class="personas-empty">Nadie está en CD actualmente.</div>';
        } else {
          enCd.sort((a, b) => a.cd.hasta - b.cd.hasta);
          listaActivos.innerHTML = safeHTML(enCd.map(({ nombre, cd }) => {
            const dias = Math.max(0, Math.ceil((cd.hasta - Date.now()) / 86400000));
            const rescates = rescatesActuales[nombre] || 0;
            return `
          <div class="cd-activo-item">
            <div class="cda-info">
              <div class="cda-name">${escapeHTML(nombre)}</div>
              <div class="cda-meta">⏳ ${dias} día${dias !== 1 ? 's' : ''} restantes</div>
              <div class="cda-progress">🔥 <b>${rescates}/${umbral}</b> rescates</div>
            </div>
            <button class="cda-liberar" data-liberar="${escapeHTML(nombre)}">Liberar</button>
          </div>`;
          }).join(''));
          listaActivos.querySelectorAll('.cda-liberar').forEach(btn => {
            btn.addEventListener('click', () => liberarCd(btn.dataset.liberar));
          });
        }
        actualizarRescateInfo();
      }

      async function liberarCd(nombre) {
        if (!isAdmin) return;
        if (!confirm(`¿Liberar a "${nombre}" del CD?\n\nEsto quitará su cooldown y volverá a estar disponible para votar.`)) return;
        try {
          await roundWrite(db,async () => ({["cooldowns/"+nombre]:null}));
          await agregarLog('cd', 'liberado_manual', `🔓 Admin liberó a "${nombre}" del CD`, { personaje: nombre });
        } catch (err) { alert("❌ " + err.message); }
      }

      function actualizarRescateInfo() {
        const umbral = Math.ceil(totalMiembros / 2);
        const activos = Object.entries(cooldownsActuales).filter(([_, cd]) => cd && cd.activo && cd.hasta > Date.now());
        if (activos.length === 0) {
          document.getElementById("rescateInfo").textContent = "No hay personajes en la Sala de Espera.";
          return;
        }
        const lineas = activos.map(([nombre]) => {
          const r = rescatesActuales[nombre] || 0;
          return `• ${escapeHTML(nombre)}: <strong>${r}/${umbral}</strong> rescates`;
        }).join("<br>");
        document.getElementById("rescateInfo").innerHTML =
          safeHTML(`<strong>Rescates en curso (umbral: ${umbral}):</strong><br>${lineas}`);
      }

      function renderStats() {
        const rounds = Object.values(historialActual).filter(round => round?.ganador);
        const counts = rounds.flatMap(round => {
          const count = round.participantes;
          if (count != null && count !== '' && Number.isFinite(Number(count))) return [Number(count)];
          if (!round.votosFinales && !round.rescatesFinales) return [];
          const votes = [...Object.values(round.votosFinales || {}),...Object.values(round.rescatesFinales || {})];
          return [votes.reduce((sum,value)=>sum+(Number(value) || 0),0)];
        });
        const total = counts.reduce((sum,n)=>sum+n,0);
        const average = counts.length ? (total/counts.length).toLocaleString('es-AR',{maximumFractionDigits:1}) : '—';
        const metrics = [
          [rounds.length,'Rondas resueltas'],
          [counts.length || !rounds.length ? total : '—','Participaciones registradas'],
          [average,'Promedio por ronda con datos']
        ];
        const cont=document.getElementById('statsContent');
        cont.innerHTML = safeHTML('<div class="stats-grid">'+metrics.map(([value,name])=>'<div class="stat-box"><div class="stat-value">'+value+'</div><div class="stat-label">'+name+'</div></div>').join('')+'</div>');
      }


      function chequearEmpate() {
        const sec = document.getElementById("sectionEmpate");
        const cerrada = votacionCerrada();
        const yaResuelto = !!ganadorFinalActual || !!ganadorRescateActual;
        if (!cerrada || yaResuelto) { sec.style.display = "none"; return; }
        const emp = obtenerEmpate();
        if (!emp) { sec.style.display = "none"; return; }
        const lista = emp.empatados.map(x => `<div><span class="emp-nombre">${escapeHTML(x.nombre)}</span><span class="emp-votos">${x.votos} votos</span></div>`).join("");
        document.getElementById("empateLista").innerHTML = safeHTML(`<strong>Empate a ${emp.maxVotos} votos:</strong>${lista}`);
        sec.style.display = "block";
        actualizarEmpateEstado();
      }

      function actualizarEmpateEstado() {
        const el = document.getElementById('empateEstado');
        if (!el) return;
        if (rngTriggerAt > 0) {
          const restante = rngTriggerAt - Date.now();
          if (restante > 0) el.textContent = `⏱ Desempate automático en ${Math.ceil(restante / 1000)}s.`;
          else el.textContent = `🎲 Desempate automático en curso...`;
        } else {
          el.textContent = `⏱ Esperando la programación del desempate.`;
        }
      }

      async function forzarRngAhora() {
        if (!isAdmin || !obtenerEmpate() || !votacionCerrada()) return;
        if (!confirm('¿Resolver ahora el empate por dados?')) return;
        try { await settle(db,'force',resetTokenActual); }
        catch (e) { alert(e.message); }
      }
      document.getElementById('btnResolverRng').onclick = forzarRngAhora;
      let closing = false;
      setInterval(async () => {
        if (!isAdmin || closing || !votacionCerrada() || ganadorRescateActual || ganadorFinalActual || rngTriggerAt > now() || !Object.values(votosActuales).some(n=>n>0)) return;
        closing = true;
        try { await settle(db,'auto',resetTokenActual); } catch (e) { console.warn(e.message); }
        finally { closing = false; }
      },3000);

      async function accionAplicarCd() {
        if (!isAdmin) return;
        const marcados = [...document.querySelectorAll("#cdDisponibles input:checked")].map(i => i.value);
        if (marcados.length === 0) { alert("Marca al menos un personaje disponible."); return; }
        const dias = Number(document.getElementById("inputCdDias").value);
        if (!Number.isInteger(dias) || dias < 1 || dias > 3650) { alert("Días inválidos."); return; }
        if (!confirm(`Aplicar CD de ${dias} días a:\n\n${marcados.join("\n")}\n\n¿Continuar?`)) return;
        const ahora = Date.now();
        const hasta = ahora + dias * 24 * 60 * 60 * 1000;
        try {
          await roundWrite(db, async () => Object.fromEntries(marcados.map(nombre => ["cooldowns/"+nombre,{activo:true,desde:ahora,hasta,motivo:"CD manual"}])));
          await agregarLog('cd', 'aplicar', `⏳ CD de ${dias} días aplicado a: ${marcados.join(', ')}`, { dias, personajes: marcados, hasta });
          alert(`✅ CD aplicado a ${marcados.length} personaje(s) durante ${dias} días.`);
        } catch (err) { alert("❌ " + err.message); }
      }

      async function accionResetRescates() {
        if (!isAdmin) return;
        if (!confirm("⚠️ Esto borrará TODOS los votos de rescate y permitirá a los rescatadores votar de nuevo.\n\n¿Continuar?")) return;
        if (!confirm("¿Estás seguro?")) return;
        try {
          await roundWrite(db,async () => {
            const data=(await get(ref(db))).val()||{};
            const changes={rescates:null,rescatadores:null};
            if(!data.config?.ganador_rescate&&!data.config?.ganador_final)
              for(const id of Object.keys(data.rescatadores||{}))removeChoice(data,id,changes,true);
            return changes;
          });
          rescatesRevelados.clear();
          await agregarLog('rescate', 'reset', '🗑 Todos los votos de rescate fueron reseteados', {});
          alert("✅ Rescates reseteados.");
        } catch (err) { alert("❌ " + err.message); }
      }

      async function accionReiniciarVotos() {
        if (!isAdmin) return;
        if (!confirm("🔄 REINICIAR VOTOS\n\nEsto hará:\n• Votos normales a 0\n• Borrar los votantes registrados\n• Borrar ganadores y resultados pendientes\n• Abrir la votación sin fecha\n• Limpiar predicciones de la ronda\n\nSE CONSERVAN:\n• Cooldowns, rescates, rescatadores\n• Configuración, roles, historial, stats\n• Usuarios y sus PINs\n\n⚡ Se creará un backup automático antes.\n\n¿Continuar?")) return;
        if (!confirm("¿Estás TOTALMENTE seguro? Esta acción no se puede deshacer (pero tendrás un backup).")) return;

        try {
          await crearBackup('reiniciar_votos', {
            votos:null,votantes:null,predicciones:null,
            'config/reset_token':'v'+now(),'config/fin_votacion':0,'config/mostrar_resultados':false,
            'config/ganador_rescate':'','config/ganador_final':'','config/ganador_metodo':'',
            'config/rng_trigger_at':0,'config/primer_votante':null,'config/predicciones_resueltas_token':null,'config/rng_resultado':null,
          });
          votosRevelados.clear();
          await agregarLog('admin', 'reiniciar_votos', '🔄 Reiniciar Votos ejecutado (backup previo guardado, votos y votantes a 0, CDs y rescates conservados)', {});
          alert("✅ Votos reiniciados.\n\nSe conservaron: cooldowns, rescates, rescatadores, historial, roles, stats y PINs de usuarios.\n💾 Puedes restaurar desde el backup si algo salió mal.");
        } catch (err) { alert("❌ " + err.message); }
      }

      async function accionResetTotal() {
        if (!isAdmin) return;
        if (!confirm("⚠️ RESET TOTAL\n\nEsto pondrá TODOS los votos a 0, borrará CDs, rescates, rescatadores, votantes, ganadores y predicciones.\n\n⚠️ El historial, stats, roles y PINs de usuarios NO se borran.\n\n⚡ Se creará un backup automático antes.\n\n¿Continuar?")) return;
        if (!confirm("¿Estás TOTALMENTE seguro? Esta acción no se puede deshacer (pero tendrás un backup).")) return;

        try {
          await crearBackup('reset_total', {
            votos:null,votantes:null,predicciones:null,
            'config/reset_token':'v'+now(),'config/fin_votacion':0,'config/mostrar_resultados':false,
            'config/ganador_rescate':'','config/ganador_final':'','config/ganador_metodo':'',
            'config/rng_trigger_at':0,'config/primer_votante':null,'config/predicciones_resueltas_token':null,'config/rng_resultado':null,
            cooldowns:null,rescatadores:null,rescates:null,
          });
          votosRevelados.clear();
          rescatesRevelados.clear();
          await agregarLog('admin', 'reset_total', '💥 RESET TOTAL ejecutado (backup previo guardado, votos, CDs, rescates, votantes, ganadores, predicciones — historial, roles, stats y PINs intactos)', {});
          alert("✅ Reset total completado.\n\nSe conservaron: historial, roles, stats y PINs de usuarios.\n💾 Puedes restaurar desde el backup si algo salió mal.");
        } catch (err) { alert("❌ " + err.message); }
      }

      async function accionCerrarAhora() {
        if (!isAdmin || !confirm('¿Cerrar la votación ahora?')) return;
        try { await settle(db,'close',resetTokenActual); alert('Votación cerrada.'); } catch (e) { alert(e.message); }
      }
      async function accionReabrir() {
        if (!isAdmin || !confirm('¿Reabrir la misma ronda? El resultado y los puntos de esta ronda se recalcularán al cerrar. Se conserva el cooldown aplicado.')) return;
        try { await reopen(db); alert('Ronda abierta.'); } catch (e) { alert(e.message); }
      }

      async function accionGuardarFecha() {
        if (!isAdmin) return;
        const val = document.getElementById("inputFecha").value;
        if (!val) { alert("Selecciona fecha y hora."); return; }
        const ts = new Date(val).getTime();
        if (isNaN(ts)) { alert("Fecha inválida."); return; }
        if (ts <= Date.now()) { if (!confirm("⚠️ La fecha ya pasó. La votación se cerrará de inmediato. ¿Continuar?")) return; }
        await roundWrite(db,async () => ({'config/fin_votacion':ts}));
        await agregarLog('admin', 'fecha_limite', `💾 Fecha límite guardada: ${formatearFechaBonita(ts)}`, { fin_votacion: ts });
        alert("✅ Fecha guardada:\n" + formatearFechaBonita(ts));
      }
      async function accionQuitarFecha() {
        if (!isAdmin) return;
        if (!confirm("¿Quitar fecha límite?")) return;
        await roundWrite(db,async () => ({'config/fin_votacion':0}));
        await agregarLog('admin', 'fecha_limite', '🗑 Fecha límite eliminada', {});
        alert("✅ Fecha eliminada.");
      }
      async function accionGuardarMiembros() {
        if (!isAdmin) return;
        const val = Number(document.getElementById("inputMiembros").value);
        if (!Number.isSafeInteger(val) || val < 1) { alert("Número inválido."); return; }
        await roundWrite(db,async () => ({'config/total_miembros':val}));
        await agregarLog('admin', 'miembros', `👥 Total de miembros cambiado a ${val}`, { total_miembros: val });
        alert("✅ Miembros actualizados a " + val);
      }
      async function accionGuardarMensaje() {
        if (!isAdmin) return;
        const val = document.getElementById("inputMensaje").value.trim();
        await set(ref(db, "config/mensaje"), val);
        await agregarLog('admin', 'mensaje', val ? `✏️ Mensaje actualizado: "${val}"` : '🗑 Mensaje borrado', {});
        alert(val ? "✅ Mensaje guardado." : "✅ Mensaje borrado.");
      }
      function accionCerrarSesion() {
        subscriptions.splice(0).forEach(stop => stop());
        isAdmin = false;
        hasRoundConfig = false;
        logsCache = [];
        filtroLogs = 'all';
        logSearch.value = '';
        for (const button of document.querySelectorAll('[data-filtro]')) button.setAttribute('aria-pressed',String(button.dataset.filtro==='all'));
        renderLogs();
        adminDiv.classList.remove("visible");
        loginDiv.classList.remove("hidden");
        keywordInput.value = "";
        loginMsg.textContent = "";
        keywordInput.focus();
      }

      document.getElementById("btnResetTotal").addEventListener("click", accionResetTotal);
      document.getElementById("btnCerrarAhora").addEventListener("click", accionCerrarAhora);
      document.getElementById("btnReabrir").addEventListener("click", accionReabrir);
      document.getElementById("btnReiniciarVotos").addEventListener("click", accionReiniciarVotos);
      document.getElementById("btnGuardarFecha").addEventListener("click", accionGuardarFecha);
      document.getElementById("btnQuitarFecha").addEventListener("click", accionQuitarFecha);
      document.getElementById("btnGuardarMiembros").addEventListener("click", accionGuardarMiembros);
      document.getElementById("btnGuardarMensaje").addEventListener("click", accionGuardarMensaje);
      document.getElementById("btnCerrarSesion").addEventListener("click", accionCerrarSesion);
      document.getElementById("btnAplicarCd").addEventListener("click", accionAplicarCd);
      document.getElementById("btnResetRescates").addEventListener("click", accionResetRescates);

      document.getElementById("inputCdDias").addEventListener("change", (e) => {
        const v = Number(e.target.value);
        if (!Number.isInteger(v) || v < 1 || v > 3650) { alert("Elegí entre 1 y 3650 días."); return; }
        if (isAdmin) roundWrite(db,async () => ({"config/cd_dias":v})).catch(e => alert(e.message));
      });
      document.getElementById("inputAutoCd").addEventListener("change", async (e) => {
        if (!isAdmin) return;
        const checked = e.target.checked;
        await roundWrite(db,async () => ({"config/auto_cd_activo":checked}));
        await agregarLog('admin', 'auto_cd_toggle', e.target.checked ? '☑ Auto-CD activado' : '☐ Auto-CD desactivado', { activo: e.target.checked });
      });

      setInterval(() => { if (isAdmin) { renderRoundStatus(); actualizarEmpateEstado(); } }, 1000);
      setInterval(() => { if (isAdmin) renderCdSection(); }, 60000);
      document.dispatchEvent(new Event('woofia-ready'));

})();
