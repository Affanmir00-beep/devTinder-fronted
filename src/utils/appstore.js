



import { configureStore } from '@reduxjs/toolkit'
import userslice from './userslice.js'
import  feedreducer from './feedslice.js'
const appstore=configureStore ({

    reducer: {
        user: userslice,
        feed:feedreducer
    }

});
export default appstore