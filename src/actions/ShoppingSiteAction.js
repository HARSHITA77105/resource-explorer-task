import { userService } from "../pages/Permission/userServices";
import config from "../constant/apiEndpoints/ApiEndPoints";

export const ShoppingSiteAction = {
    getAllProducts,
   
};


async function getAllProducts(payload) {
    try {
      // debugger;
      const apiEndpoint = `${config.apiName.getAllProducts}`;
      const response = await userService.get(apiEndpoint,payload);
      if (response?.status === 200) {
        return response.data;
      } else {
        return null;
      }
    } catch (error) {
      console.log(error, "error");
      return null;
    }
  }

  async function getExpenseList(payload) {
    try {
      // debugger;
      const apiEndpoint = `${config.apiName.getAllExpenses}`;
      const response = await userService.post(apiEndpoint,payload);
      if (response?.status === 200) {
        return response.data;
      } else {
        return null;
      }
    } catch (error) {
      console.log(error, "error");
      return null;
    }
  }
