import { Checkbox, FormControlLabel } from "@mui/material"

export const GenericCheckbox = ({ checked, onChangeHandle, label }) => {

    return (
        <FormControlLabel
            control={
                <Checkbox
                    checked={checked}
                    onChange={(e) => onChangeHandle(e.target.checked)}
                    name="checkbox"
                />
            }
            label={label}
        />
    )
}