export default {
    upload: {
        config: {
            provider: "cloudinary",
            providerOptions: {
                cloud_name: process.env.CLOUDINARY_NAME,
                api_key: process.env.CLOUDINARY_KEY,
                api_secret: process.env.CLOUDINARY_SECRET,
            },
            actionOptions: {
                upload: {},
                delete: {},
            },
        },
    },
    
    "cloudinary-media-library": {
        enabled: true,
        config: {
            cloudName: process.env.CLOUDINARY_NAME,
            apiKey: process.env.CLOUDINARY_KEY,
            encryptionKey: process.env.CLOUDINARY_ENCRYPTION_KEY,
        },
    },
};




//   export default {
//     'cloudinary-media-library': {
//         enabled: true,
//         config: {
//             cloudName: 'your-cloud-name',
//             apiKey: 'your-api-key',
//             encryptionKey: '32 chars encryption key',
//         },
//     },
// };