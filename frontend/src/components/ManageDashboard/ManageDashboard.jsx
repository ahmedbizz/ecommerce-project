import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  Avatar,
  Divider,
  IconButton,
  Typography,
  Button,
  Menu,
  MenuItem,
} from "@mui/material";
import LanguageIcon from "@mui/icons-material/Language";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import HomeIcon from "@mui/icons-material/Home";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useState } from "react";
import Dashboard from "@mui/icons-material/Dashboard";
import { AuthContext } from "../../context/AuthContext"; // تأكد من المسار الصحيح
import { useTranslation } from "react-i18next";
import Cookies from "js-cookie";
import { useContext } from "react";
export default function Sidebar() {
  const { i18n } = useTranslation();

  const { t } = useTranslation();
  const { user, logoutUser } = useContext(AuthContext);
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorElang, setAnchorElang] = useState(null);
  const [anchorElProducts, setAnchorElProducts] = useState(null);
  const [anchorElFinance, setAnchorElFinance] = useState(null);
  const [anchorElWarehouses, setAnchorElWarehouses] = useState(null);
  const [anchorElUsers, setAnchorElUsers] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(1);
  // to cahange langueg
  const options = ["AR", "ENG"];
  const handleMenuItemClick = (event, index) => {
    setSelectedIndex(index);
    Cookies.set("language", index, { expires: 7, secure: true });
    setAnchorEl(null);
    if (index === 0) {
      i18n.changeLanguage("ar");
    } else {
      i18n.changeLanguage("en");
    }
  };
  const open = Boolean(anchorElang);
  const handleClickListItem = (event) => {
    setAnchorElang(event.currentTarget);
  };
  const handleCloseElang = () => {
    setAnchorElang(null);
  };
  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleLogout = () => {
    logoutUser();
    handleClose();
  };
  const handleOpenFinance = (event) => {
    setAnchorElFinance(event.currentTarget);
  };

  const handleCloseFinance = () => {
    setAnchorElFinance(null);
  };
  const handleOpenProducts = (event) => {
    setAnchorElProducts(event.currentTarget);
  };

  const handleCloseProducts = () => {
    setAnchorElProducts(null);
  };
  const handleOpenWarehouses = (event) => {
    setAnchorElWarehouses(event.currentTarget);
  };

  const handleCloseWarehouses = () => {
    setAnchorElWarehouses(null);
  };

  const handleOpenUsers = (event) => {
    setAnchorElUsers(event.currentTarget);
  };

  const handleCloseUsers = () => {
    setAnchorElUsers(null);
  };

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      PaperProps={{
        sx: {
          width: 290,
          background: "#fff",
          borderLeft: "1px solid #e0e0e0",
        },
      }}
    >
      {/* -------------------- HEADER -------------------- */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 2,
        }}
      >
        <Button
          startIcon={<Dashboard />}
          variant="h6"
          component={Link}
          to="/System"
        ></Button>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* صورة المستخدم وقائمة */}
        </Box>
        <IconButton onClick={handleClickListItem}>
          <LanguageIcon />
        </IconButton>

        <Menu
          id="lock-menu"
          anchorEl={anchorElang}
          open={open}
          onClose={handleCloseElang}
          MenuListProps={{
            "aria-labelledby": "lock-button",
            role: "listbox",
          }}
        >
          {options.map((option, index) => (
            <MenuItem
              key={option}
              selected={index === selectedIndex}
              onClick={(event) => handleMenuItemClick(event, index)}
              sx={{ fontSize: "10px" }}
            >
              {option}
            </MenuItem>
          ))}
        </Menu>

        {/* <IconButton component={Link} to="/dashboard">
          <HomeIcon />
        </IconButton> */}
      </Box>

      <Divider />

      {/* -------------------- USER INFO -------------------- */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end", // ← المهمة
          alignItems: "center",
          width: "100%",
        }}
      >
        {user ? (
          <>
            <IconButton onClick={handleMenu}>
              <MoreVertIcon />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem component={Link} to="/profile" onClick={handleClose}>
                {t("Profile")}
              </MenuItem>
              <MenuItem onClick={handleLogout}> {t("Logout")}</MenuItem>
            </Menu>
          </>
        ) : (
          <Link to="/login">{t("Login")}</Link>
        )}
      </Box>
      <Box sx={{ textAlign: "center", p: 2 }}>
        <Avatar
          sx={{
            width: 70,
            height: 70,
            mx: "auto",
          }}
          src={
            user.image
              ? `${import.meta.env.VITE_BASE_URL}/images/Users/${user.image}`
              : "/user-avatar.jpg"
          }
        />
        <Typography variant="h6" sx={{ mt: 1 }}>
          {user?.FullName}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {user?.email}
        </Typography>
      </Box>

      <Divider />

      {/* -------------------- MENU -------------------- */}
      <List>
        <ListItemButton
          onClick={() => setAnchorElFinance(!anchorElFinance)}
          sx={{
            "&:hover": { background: "#f5f5f5" },
            borderRadius: 1,
            px: 2,
            py: 1,
            mb: 0.5,
          }}
        >
          <ListItemText
            primary={t("Finance Management")}
            primaryTypographyProps={{ fontSize: 15, fontWeight: 600 }}
          />
        </ListItemButton>

        <Collapse in={anchorElFinance} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              component={Link}
              to="/System/PaymentMethods"
              onClick={handleCloseFinance}
              sx={{ pl: 4 }}
            >
              {t("Payment Methods")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/Taxes"
              onClick={handleCloseFinance}
              sx={{ pl: 4 }}
            >
              {t("Taxes")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/Taxe/create"
              onClick={handleCloseFinance}
              sx={{ pl: 4 }}
            >
              {t("Create Taxe")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/Accounts"
              onClick={handleCloseFinance}
              sx={{ pl: 4 }}
            >
              {t("Accounts")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/journalEntryDetails"
              onClick={handleCloseFinance}
              sx={{ pl: 4 }}
            >
              {t("Journal Entry Details")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/Invoices"
              onClick={handleCloseFinance}
              sx={{ pl: 4 }}
            >
              {t("Invoices")}
            </ListItemButton>
          </List>
        </Collapse>

        <ListItemButton
          onClick={() => setAnchorElProducts(!anchorElProducts)}
          sx={{
            "&:hover": { background: "#f5f5f5" },
            borderRadius: 1,
            px: 2,
            py: 1,
            mb: 0.5,
          }}
        >
          <ListItemText
            primary={t("Products")}
            primaryTypographyProps={{ fontSize: 15, fontWeight: 600 }}
          />
        </ListItemButton>

        <Collapse in={anchorElProducts} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              component={Link}
              to="/System/products"
              onClick={handleCloseProducts}
            >
              {t("Display Products")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/product/create"
              onClick={handleCloseProducts}
            >
              {t("Create Product")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/categorys"
              onClick={handleCloseProducts}
            >
              {t("Display Category")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/categorys/create"
              onClick={handleCloseProducts}
            >
              {t("Create Category")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/Brands"
              onClick={handleCloseProducts}
            >
              {t("Display Brand")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/Brands/create"
              onClick={handleCloseProducts}
            >
              {t("Create Brand")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/Sizes"
              onClick={handleCloseProducts}
            >
              {t("Display Size")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/Size/create"
              onClick={handleCloseProducts}
            >
              {t("Create Size")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/TargetGroups"
              onClick={handleCloseProducts}
            >
              {t("Display TargetGroup")}
            </ListItemButton>
            <ListItemButton
              component={Link}
              to="/System/TargetGroup/create"
              onClick={handleCloseProducts}
            >
              {t("Create TargetGroup")}
            </ListItemButton>
          </List>
        </Collapse>

        {/* ادارة المستودع والمخزون  */}

        <ListItemButton
          onClick={() => setAnchorElWarehouses(!anchorElWarehouses)}
          sx={{
            "&:hover": { background: "#f5f5f5" },
            borderRadius: 1,
            px: 2,
            py: 1,
            mb: 0.5,
          }}
        >
          <ListItemText
            primary={t("Warehouses")}
            primaryTypographyProps={{ fontSize: 15, fontWeight: 600 }}
          />
        </ListItemButton>

        <Collapse in={anchorElWarehouses} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              component={Link}
              to="/System/wareHouses"
              onClick={handleCloseWarehouses}
            >
              {t("Display WareHouse")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/wareHouse/create"
              onClick={handleCloseWarehouses}
            >
              {t("Create WareHouse")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/inventorys"
              onClick={handleCloseWarehouses}
            >
              {t("Display Inventory")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/inventory/create"
              onClick={handleCloseWarehouses}
            >
              {t("Create Inventory")}
            </ListItemButton>
          </List>
        </Collapse>

        <ListItemButton
          onClick={() => setAnchorElUsers(!anchorElUsers)}
          sx={{
            "&:hover": { background: "#f5f5f5" },
            borderRadius: 1,
            px: 2,
            py: 1,
            mb: 0.5,
          }}
        >
          <ListItemText
            primary={t("Users")}
            primaryTypographyProps={{ fontSize: 15, fontWeight: 600 }}
          />
        </ListItemButton>

        {/* إدارة المستخدمين */}
        <Collapse in={anchorElUsers} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              component={Link}
              to="/System/users"
              onClick={handleCloseUsers}
            >
              {t("Display Users")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/users/create"
              onClick={handleCloseUsers}
            >
              {t("Create User")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/role"
              onClick={handleCloseUsers}
            >
              {t("Display Role")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/role/create"
              onClick={handleCloseUsers}
            >
              {t("Create Role")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/groups"
              onClick={handleCloseUsers}
            >
              {t("Display Groups")}
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/System/group/create"
              onClick={handleCloseUsers}
            >
              {t("Create Group")}
            </ListItemButton>
          </List>
        </Collapse>
      </List>
    </Drawer>
  );
}
