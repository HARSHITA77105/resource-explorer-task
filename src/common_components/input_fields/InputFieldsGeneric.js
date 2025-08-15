import { Checkbox, FormControlLabel, Grid } from '@mui/material'
import React, { useState } from 'react'
import GenericTextfield from './GenericTextfield'
import GenericAutocomplete from './GenericAutocomplete'

const InputFieldsGeneric = ({fieldList}) => {
 const [inputFields,setInputFields] = useState(fieldList);

    const handleChange = (val,name)=>{
   let temp = inputFields?.map((item)=>{
    if(item?.key===name){
        return {...item,[name]:val}
    }
    else {
        return item
    }
   })

   setInputFields(temp);

    }

    console.log(inputFields,"inputFields");

  return ( <Grid container spacing={3}>
        {fieldList?.map((item)=>{
            if(item?.typeId===1){
                return <Grid item xs={2}><GenericTextfield fullwidth label={item?.fieldName} value={item?.[item?.key]} onChangeHandle={(val)=>handleChange(val,item?.key)}/></Grid>
            }
         else if(item?.typeId===2){
            return <Grid item xs={2}><GenericAutocomplete fullwidth label={item?.fieldName}/></Grid>
         }
         else if(item?.typeId===3){
            return <Grid item xs={2}> <GenericTextfield label={item?.fieldName}/></Grid>
         }
         else if(item?.typeId===4){
            return <Grid item xs={2}> <FormControlLabel control={<Checkbox defaultChecked />} label={item?.fieldName} /></Grid>
         }
            
        })}
        </Grid>
    
  )
}

export default InputFieldsGeneric