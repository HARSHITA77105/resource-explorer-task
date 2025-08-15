import axios from "axios";
// import config from "./config";
import { useSelector } from "react-redux";
import config, { loginUrl } from "./config";

export const userService = {
  get,
  post,
  put,
  getworkFlow,
  Delete,
  postLMP,

  post2,
  get2,
  getUserDetails,
  getOptionsUserDetails,
  login

};

// AUTH DATA AND OTHER INFORMATION
// const authData = useSelector((state) => state.rootReducer.data);
const authData = { token: "d3v3lop3r" };

// const token = localStorage?.getItem("token")
// console.log(token, "HARSHITATOKEN")

// function post(apiEndpoint, payload) {
//   debugger

//   return axios
//     .post(config.baseUrl + apiEndpoint, payload, getOptions())
//     .then((response) => {
//       return response;
//     })
//     .catch((err) => {
//       if (err.response != undefined && err.response.status == 401) {
//         window.open("/", "_self");
//       } else {
//         //alert('operation not able to perform');
//       }
//     });
// }


// function post(apiEndpoint, payload) {

//   return axios
//     .post(config.baseUrl + apiEndpoint, payload, getOptions())
//     .then((response) => {
//       return response; // Return the response for successful requests
//     })
//     .catch((err) => {
//       if (err.response && err.response.status === 401) {
//         window.open("/", "_self");
//       } else if (err.response) {
//         // Return the error response so the caller can handle it
//         return err.response;
//       } else {
//         // If no response is available, throw a generic error
//         throw new Error("An unknown error occurred");
//       }
//     });
// }

function post(apiEndpoint, payload) {
  return axios
    .post(config.baseUrl + apiEndpoint, payload, getOptions())
    .then((response) => {
      return response;
    })
    .catch((err) => {
      if (err.response && err.response.status === 401) {
        window.open("/", "_self");
      } else if (err.response) {
        return {
          ...err.response,
          isError: true,
        };
      } else {
        // Backend is down or CORS/network issue
        return {
          data: null,
          status: 500,
          message: "Network Error or Backend is down",
          isError: true,
        };
      }
    });
}







function post2(apiEndpoint, payload) {

  return axios
    .post(config.baseUrl + apiEndpoint, payload, getOptions())
    .then((response) => {
      return response;
    })
    .catch((err) => {
      if (err.response != undefined && err.response.status == 401) {
        window.open("/", "_self");
      } else {
        //alert('operation not able to perform');
      }
    });
}



function put(apiEndpoint, payload) {

  return axios
    .put(config.baseUrl + apiEndpoint, payload, getOptions())
    .then((response) => {
      return response;
    })
    .catch((err) => {
      if (err.response != undefined && err.response.status == 401) {
        window.open("/", "_self");
      } else if (err.response) {
        // Return the error response so the caller can handle it
        return err.response;
      }
      else {
        //alert('operation not able to perform');
      }
    });
}



function Delete(apiEndpoint, payload) {

  return axios
    .delete(config.baseUrl + apiEndpoint, payload, getOptions())
    .then((response) => {
      return response;
    })
    .catch((err) => {
      if (err.response != undefined && err.response.status == 401) {
        window.open("/", "_self");
      } else {
        //alert('operation not able to perform');
      }
    });
}










function get(apiEndpoint, userId) {

  console.log(config.baseUrl + apiEndpoint, "lllllll")
  return (


    axios
      .get(config.baseUrl + apiEndpoint, getOptions())
      //return axios.get(apiEndpoint, getOptions())
      .then((response) => {
        return response;
      })
      .catch((err) => {
        // alert('Please login again');
        if (err.response != undefined && err.response.status == 401) {
          window.open("/", "_self");
        } else {

          return {
            data: null,
            status: 500,
            message: "Network Error or Backend is down",
            isError: true,
          };
          // alert('operation not able to perform');
        }
      })
  );
}



function getUserDetails(apiEndpoint, token) {

  console.log(config.loginUrl + apiEndpoint, "lllllll")
  return (


    axios
      .get(config.loginUrl + apiEndpoint, getOptionsUserDetails(token))
      //return axios.get(apiEndpoint, getOptions())
      .then((response) => {
        return response;
      })
      .catch((err) => {
        // alert('Please login again');
        if (err.response != undefined && err.response.status == 401) {
          window.open("/", "_self");
        } else {

          return {
            data: null,
            status: 500,
            message: "Network Error or Backend is down",
            isError: true,
          };
          // alert('operation not able to perform');
        }
      })
  );
}



function get2(apiEndpoint, userId) {

  console.log(config.baseUrl + apiEndpoint, "lllllll")
  return (


    axios
      .get(config.baseUrl + apiEndpoint, getOptions())
      //return axios.get(apiEndpoint, getOptions())
      .then((response) => {
        return response;
      })
      .catch((err) => {
        // alert('Please login again');
        if (err.response != undefined && err.response.status == 401) {
          window.open("/", "_self");
        } else {
          // alert('operation not able to perform');
        }
      })
  );
}

function postLMP(apiEndpoint, payload) {

  return axios
    .post(config.baseUrl + apiEndpoint, payload, getOptionsLMP())
    .then((response) => {
      return response;
    })
    .catch((err) => {
      if (err.response != undefined && err.response.status == 401) {
        window.open("/", "_self");
      } else {
        //alert('operation not able to perform');
      }
    });
}



function login(apiEndpoint, payload) {

  return axios
    .post(config.loginUrl + apiEndpoint, payload)
    .then((response) => {
      console.log(response, "FINAL")
      return response;
    })
    .catch((err) => {
      console.log(err, "FINAL")

      return err

      // if (err.response != undefined && err.response.status == 401) {
      //   window.open("/", "_self");
      // } else {
      //   //alert('operation not able to perform');
      // }
    });
}











function getworkFlow(apiEndpoint, payload) {
  var response = axios({
    method: "get",
    url: config.baseUrl + apiEndpoint,
    data: payload,
    headers: {
      Authorization: "Bearer " + localStorage.getItem("token"),
      "auth-head": "d3v3lop3r",
    },
  })
    .then(function (response) {
      //handle success

      return response;
    })
    .catch(function (response) {
      //handle error
    });
  return response;
}

function getOptions() {

  const token = localStorage.getItem('token'); // always read fresh


  // alert()
  let options = {};
  // if (localStorage.getItem('token')) {
  //     options.headers = {
  //         'Authorization': 'Bearer ' + localStorage.getItem("token"),
  //     };
  // }
  if (authData?.token) {
    options.headers = {
      // Authorization: "Bearer " + authData?.token,

      Authorization: "Bearer " + token,

      "auth-head": "d3v3lop3r",
      // "userId": 3,
      // "userRoleId": 1,
      // "userCompanyId": 1


    };
  }
  return options;
}



function getOptionsUserDetails(token) {

  // alert()
  let options = {};
  // if (localStorage.getItem('token')) {
  //     options.headers = {
  //         'Authorization': 'Bearer ' + localStorage.getItem("token"),
  //     };
  // }
  if (authData?.token) {
    options.headers = {
      // Authorization: "Bearer " + authData?.token,

      Authorization: "Bearer " + token,

      "auth-head": "d3v3lop3r",
      // "userId": 3,
      // "userRoleId": 1,
      // "userCompanyId": 1


    };
  }
  return options;
}


function getOptionsLMP() {
  // alert()
  let options = {};
  // if (localStorage.getItem('token')) {
  //     options.headers = {
  //         'Authorization': 'Bearer ' + localStorage.getItem("token"),
  //     };
  // }
  if (authData?.token) {
    options.headers = {
      Authorization: "Bearer " + "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJTUzAzMS14WGp3dF9EZWxpbWV0ZXJYeC1mY2VhOTIwZjc0MTJiNWRhN2JlMGNmNDJiOGM5Mzc1OS14WGp3dF9EZWxpbWV0ZXJYeC1GREdWQkBeJjIiLCJleHAiOjE3MzM5Nzk1MzE5NjAsImlhdCI6MTczMzk3OTUyOH0.a25K6c-dEEK4Nne0RXn53hXMo7yxvnhhiMF68i258LkWWz6ytO1YjTYb6Q3RdUDy7_JHVNB0_dKE-mhGq1tkYA",
      "auth-head": "d3v3lop3r",

      // userId: 3,
      // userCompanyId: 1,
      // userRoleId: 1
    };
  }
  return options;
}








