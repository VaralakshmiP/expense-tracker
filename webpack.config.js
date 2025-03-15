const path = require('path');

module.exports = {
    entry: './src/index.ts',
    output: {
        filename: 'bundle.js',  // output file
        path: path.resolve(__dirname, 'dist') // output directory
    },
    module: {
        rules: [
            {
                test: /\.ts$/,
                use: 'ts-loader',
                exclude: /node_modules/
            }
        ]
    },
    devServer: {
        static: './public',
        hot: true,
        port: 3000,
        open: true
    },
    resolve: {
        extensions: ['.ts', '.js']
    },
    mode: 'development',
}