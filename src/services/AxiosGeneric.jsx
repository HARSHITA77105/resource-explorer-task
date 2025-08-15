import axios from 'axios'
import { Base_url } from '../constant/Configs'


export function getOptions() {
    let options = {};
        options.headers = {
            'Authorization': 'Bearer ' + localStorage.getItem("token"),
            'Access-Control-Allow-Origin': '*',
            'userRoleId': null,
            'moduleId': null,
        };
    return options;
}

// simple get Method
const simpleGet = (apiEndpoint,signal)=>()=>{
    return axios.get(Base_url+apiEndpoint)
}


// get Method
const get = (apiEndpoint,signal)=>{
    return axios.get(Base_url+apiEndpoint,{...getOptions(),signal})
}


// post Method
const post = (apiEndpoint,payload,signal)=>{
    return axios.get(Base_url+apiEndpoint,payload,{...getOptions(),signal})
}

// put Method
const put = (apiEndpoint,payload,signal)=>{
    return axios.get(Base_url+apiEndpoint,payload,{...getOptions(),signal})
}

export {simpleGet,get,post,put}