
import serve from 'rollup-plugin-serve';
import resolve from '@rollup/plugin-node-resolve';

export default {
    input: 'public/functional/list.js',
    output: {
        file: 'public/functional/bundle.js',
        format: 'iife',
    },
    plugins: [
        resolve(),
        serve({
            open: true,
            contentBase: 'public/functional',
            port: 4000,
            mimeTypes: {
                'application/javascript':['js']
            }
        })
    ]
};
