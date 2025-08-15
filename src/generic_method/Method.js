import moment from "moment";
import { DATE_FORMAT, DATE_TIME_FORMAT } from "../constant/Configs";


export const DateFormater = (date) => {
    return date ? moment(date).format(DATE_FORMAT) : null;
  };
 
  
  
  export const DateTimeFormater = (date) => {
    return date ? moment(date).format(DATE_TIME_FORMAT) : null;
  };

  export const MaxRangeDate = (current, minusDate = 0) => {
    //debugger;
    let currentDate = new Date(
      new Date(current || new Date()) - 1000 * 60 * 60 * 24 * minusDate
    );
    let m = `${currentDate.getFullYear()}-${
      currentDate.getMonth() + 1 < 10
        ? "0" + (currentDate.getMonth() + 1)
        : currentDate.getMonth() + 1
    }-${
      currentDate.getDate() < 10
        ? `0${currentDate.getDate() - minusDate}`
        : currentDate.getDate() - minusDate
    }`;
    return m;
  };