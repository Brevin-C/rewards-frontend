const { defineConfig } = require('@vue/cli-service');
const webpack = require('webpack')
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: '/',
  devServer: {
    client: {
      overlay: false,
    }
  },
  configureWebpack: {
    resolve: {
      fallback: {
        crypto: require.resolve('crypto-browserify'),
        stream: require.resolve('stream-browserify'),
        vm: require.resolve('vm-browserify')
      }
    },
    plugins: [
      new webpack.ProvidePlugin({ Buffer: ["buffer", "Buffer"] })
    ]
  },
  productionSourceMap: false,  // 生产环境的 source map
  devServer: {
    port: '2345',
    client: {
      overlay: false,
    },
    https:true,
    proxy: {
      '/api': {
        // target: 'http://192.168.0.154:5577',
        // target: 'http://120.79.221.36:10090/',
        // target: 'https://storage-test.titannet.io/',
        target: 'https://fil-api-test.titannet.io/',
        // target: 'https://test4.titannet.io/',
        // target: 'https://test4-dev.titannet.io/',
        // storage-test.titannet.io
        changeOrigin: true,
        // pathRewrite: {
        // '^fapi': ''
        // }
      },
    }
  }
})
