import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

const TextFieldComponent = ({
    value,
    onChange,
    label,
    name,
    width = "100%",
    id,
    required,
    error = null,
    helperText = null,
    ...rest
}) => {
    // console.log({ name, error, helperText, value });
    return (
        <Box
            sx={{
                width: {
                    xs: "100%",
                    md: width,
                },
            }}
        >
            <TextField
                id={id}
                label={label}
                name={name}
                value={value}
                variant="outlined"
                onChange={onChange}
                fullWidth
                required={required}
                error={error}
                helperText={helperText}
                {...rest}
                sx={{
                    "& .MuiInputBase-root": {
                        borderRadius: "8px",
                        position: "relative", // Ensure it's positioned properly
                        zIndex: 0, // Add z-index to keep the input above dropdown
                    },
                    zIndex: 0, // Add z-index to the whole component
                }}
            />
        </Box>
    );
};

export default TextFieldComponent;
