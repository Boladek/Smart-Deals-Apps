// import { Link } from "react-router-dom";
// import ListItem from "@mui/material/ListItem";
// import ListItemButton from "@mui/material/ListItemButton";
// import ListItemIcon from "@mui/material/ListItemIcon";
// import ListItemText from "@mui/material/ListItemText";

// const sideBarItemActiveStyles = {
// 	color: "primary.main",
// 	borderRight: "0.25rem solid #E41F26",
// };

// const sideBarItemStyles = {
// 	color: "#594E4E",
// 	"&:hover": { ...sideBarItemActiveStyles },
// };

// const sidebarIconActiveStyles = {
// 	color: "primary.main",
// };

// const sideBarIconStyles = {
// 	color: "#594E4E",
// 	fontSize: "0.875rem !important",
// 	"&:hover": { ...sidebarIconActiveStyles },
// };

// const DrawerItem = ({
// 	text,
// 	open,
// 	Icon,
// 	linkTo,
// 	setValue,
// 	setItemOnHover,
// 	itemOnHover,
// 	value,
// 	itemValue,
// 	...rest
// }) => {
// 	return (
// 		<ListItem
// 			key={text}
// 			disablePadding
// 			sx={{
// 				display: "block",
// 				borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
// 				...sideBarItemStyles,
// 				...(value === itemValue && sideBarItemActiveStyles),
// 			}}
// 			component={Link}
// 			to={linkTo}
// 			onClick={() => setValue(itemValue)}
// 			onMouseEnter={() => setItemOnHover(itemValue)}
// 			onMouseLeave={() => setItemOnHover(null)}
// 			{...rest}
// 		>
// 			<ListItemButton
// 				sx={{
// 					minHeight: 48,
// 					justifyContent: open ? "initial" : "center",
// 					px: 2.5,
// 				}}
// 			>
// 				<ListItemIcon
// 					sx={{
// 						minWidth: 0,
// 						mr: open ? 3 : "auto",
// 						justifyContent: "center",
// 						...sideBarIconStyles,
// 						...(value === itemValue && sidebarIconActiveStyles),
// 						...(itemValue === itemOnHover && sidebarIconActiveStyles),
// 					}}
// 				>
// 					{Icon && <Icon />}
// 				</ListItemIcon>
// 				<ListItemText
// 					primary={text}
// 					sx={{ opacity: open ? 1 : 0, fontSize: "0.875rem !important" }}
// 				/>
// 			</ListItemButton>
// 		</ListItem>
// 	);
// };

// export default DrawerItem;

// DrawerItem.jsx
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Tooltip from "@mui/material/Tooltip";
import { Link } from "react-router-dom";

const DrawerItem = ({
    text,
    open,
    Icon,
    linkTo,
    active = false,
    setItemOnHover,
    itemOnHover,
}) => {
    const showTooltip = !open;

    return (
        <Tooltip title={showTooltip ? text : ""} placement="right">
            <ListItemButton
                component={Link}
                to={linkTo}
                onMouseEnter={() => setItemOnHover?.(text)}
                onMouseLeave={() => setItemOnHover?.(null)}
                selected={active}
                sx={{
                    borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                    ...(active && {
                        bgcolor: "rgba(211, 47, 47, 0.10)",
                        "& .MuiListItemIcon-root": { color: "#d32f2f" },
                        "& .MuiListItemText-primary": {
                            color: "#d32f2f",
                            fontWeight: 600,
                        },
                    }),
                }}
            >
                <ListItemIcon sx={{ color: active ? "#d32f2f" : "inherit" }}>
                    <Icon />
                </ListItemIcon>

                {open && <ListItemText primary={text} />}
            </ListItemButton>
        </Tooltip>
    );
};

export default DrawerItem;
