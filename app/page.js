"use client";

import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Paper,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MessageIcon from "@mui/icons-material/Message";
import SearchIcon from "@mui/icons-material/Search";

export default function LinkedInHome() {
  const posts = [
    {
      name: "Mayuri Patil",
      role: "QA Engineer",
      content:
        "Excited to share that I started learning Selenium automation testing 🚀",
    },
    {
      name: "Ganesh Deshmukh",
      role: "IoT Developer",
      content:
        "Working on an automated IoT lab project. This is going to be futuristic!",
    },
    {
      name: "Ranjith Kumar",
      role: "Software Engineer",
      content:
        "Completed my Next.js + Material UI screening task successfully 💯",
    },
  ];

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* NAVBAR */}
      {/* <AppBar position="sticky">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">LinkedIn</Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <TextField size="small" placeholder="Search" />
            <IconButton color="inherit">
              <SearchIcon color=" "/>
            </IconButton>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton color="inherit">
              <HomeIcon />
            </IconButton>
            <IconButton color="inherit">
              <PeopleIcon />
            </IconButton>
            <IconButton color="inherit">
              <WorkIcon />
            </IconButton>
            <IconButton color="inherit">
              <MessageIcon />
            </IconButton>
            <IconButton color="inherit">
              <NotificationsIcon />
            </IconButton>
            <Avatar sx={{ width: 32, height: 32 }}>K</Avatar>
          </Box>
        </Toolbar>
      </AppBar> */}

      {/* TOP NAVBAR (Always visible) */}
        {/* TOP NAVBAR */}
        <AppBar position="sticky">
  <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
    
    {/* LEFT SIDE (LOGO / AVATAR) */}
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      
      {/* MOBILE AVATAR */}
      <Avatar sx={{ width: 32, height: 32, display: { xs: "flex", md: "none" } }}>
        K
      </Avatar>

      {/* DESKTOP LOGO */}
      <Typography
        variant="h6"
        sx={{ display: { xs: "none", md: "block" } }}
      >
        LinkedIn
      </Typography>
    </Box>

    {/* SEARCH BAR (BOTH MOBILE + DESKTOP) */}
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, flex: 1, mx: 2 }}>
      <TextField
        size="small"
        placeholder="Search"
        sx={{
          width: { xs: "100%", md: "300px" },   // Desktop width same like before
          backgroundColor: "#eef3f8",
          borderRadius: 1,
        }}
      />

      {/* SEARCH ICON (ONLY MOBILE) */}
      <IconButton sx={{ display: { xs: "flex", md: "none" } }}>
        <SearchIcon />
      </IconButton>

      {/* SEARCH ICON (ONLY DESKTOP) */}
      <IconButton sx={{ display: { xs: "none", md: "flex" } }} color="inherit">
        <SearchIcon />
      </IconButton>
    </Box>

    {/* RIGHT SIDE ICONS */}
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      
      {/* MOBILE MESSAGE ONLY */}
      <IconButton sx={{ display: { xs: "flex", md: "none" } }} color="inherit">
        <MessageIcon />
      </IconButton>

      {/* DESKTOP FULL ICONS */}
      <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
        <IconButton color="inherit">
          <HomeIcon />
        </IconButton>
        <IconButton color="inherit">
          <PeopleIcon />
        </IconButton>
        <IconButton color="inherit">
          <WorkIcon />
        </IconButton>
        <IconButton color="inherit">
          <MessageIcon />
        </IconButton>
        <IconButton color="inherit">
          <NotificationsIcon />
        </IconButton>
        <Avatar sx={{ width: 32, height: 32 }}>K</Avatar>
      </Box>
    </Box>

  </Toolbar>
</AppBar>


{/* MOBILE BOTTOM NAVBAR */}
<AppBar
  position="fixed"
  sx={{
    top: "auto",
    bottom: 0,
    display: { xs: "block", md: "none" },
  }}
>
  <Toolbar sx={{ display: "flex", justifyContent: "space-around" }}>
    <IconButton color="inherit">
      <HomeIcon />
    </IconButton>
    <IconButton color="inherit">
      <PeopleIcon />
    </IconButton>
    <IconButton color="inherit">
      <WorkIcon />
    </IconButton>
    <IconButton color="inherit">
      <NotificationsIcon />
    </IconButton>
  </Toolbar>
</AppBar>


      {/* MAIN GRID LAYOUT */}
      <Box sx={{ p: 2 ,  display: "flex", alignItems: "center"}}>
        <Grid container spacing={2} >
          {/* LEFT COLUMN */}
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 2 }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Avatar sx={{ width: 60, height: 60 }}>K</Avatar>

                <Typography variant="h6">Kratos Pawar</Typography>

                <Typography variant="body2" color="text.secondary">
                  Full Stack Developer | MERN | Java | Next.js
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle2">Recent</Typography>

              <List dense>
                <ListItem disablePadding>
                  <ListItemText primary="#nextjs" />
                </ListItem>
                <ListItem disablePadding>
                  <ListItemText primary="#mui" />
                </ListItem>
                <ListItem disablePadding>
                  <ListItemText primary="#webdev" />
                </ListItem>
              </List>
            </Paper>
          </Grid>

          {/* CENTER COLUMN */}
          <Grid item xs={12} md={6}>
            {/* POST BOX */}
            <Paper sx={{ p: 2, mb: 2 }}>
              <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                <Avatar>K</Avatar>
                <TextField fullWidth size="small" placeholder="Start a post" />
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mt: 2,
                }}
              >
                <Button>Photo</Button>
                <Button>Video</Button>
                <Button>Event</Button>
                <Button>Article</Button>
              </Box>
            </Paper>

            {/* POSTS */}
            {posts.map((post, index) => (
              <Card key={index} sx={{ mb: 2 }}>
                <CardContent>
                  <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                    <Avatar>{post.name[0]}</Avatar>

                    <Box>
                      <Typography variant="subtitle1">{post.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {post.role}
                      </Typography>
                    </Box>
                  </Box>

                  <Typography sx={{ mt: 2 }}>{post.content}</Typography>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Button size="small">Like</Button>
                    <Button size="small">Comment</Button>
                    <Button size="small">Repost</Button>
                    <Button size="small">Send</Button>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Grid>

          {/* RIGHT COLUMN */}
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6">LinkedIn News</Typography>

              <Divider sx={{ my: 2 }} />

              <List>
                <ListItem>
                  <ListItemText
                    primary="Next.js hiring is growing"
                    secondary="Many companies switching to Next.js"
                  />
                </ListItem>

                <ListItem>
                  <ListItemText
                    primary="Automation testing is trending"
                    secondary="Selenium & Playwright in demand"
                  />
                </ListItem>

                <ListItem>
                  <ListItemText
                    primary="MUI is used widely"
                    secondary="Many startups prefer Material UI"
                  />
                </ListItem>
              </List>
            </Paper>

            <Paper sx={{ p: 2, mt: 2 }}>
              <Typography variant="h6">People you may know</Typography>

              <Divider sx={{ my: 2 }} />

              <List>
                <ListItem
                  secondaryAction={
                    <Button variant="outlined" size="small">
                      Connect
                    </Button>
                  }
                >
                  <ListItemAvatar>
                    <Avatar>R</Avatar>
                  </ListItemAvatar>
                  <ListItemText primary="Ranjith" secondary="Developer" />
                </ListItem>

                <ListItem
                  secondaryAction={
                    <Button variant="outlined" size="small">
                      Connect
                    </Button>
                  }
                >
                  <ListItemAvatar>
                    <Avatar>M</Avatar>
                  </ListItemAvatar>
                  <ListItemText primary="Mayuri" secondary="QA Engineer" />
                </ListItem>
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
