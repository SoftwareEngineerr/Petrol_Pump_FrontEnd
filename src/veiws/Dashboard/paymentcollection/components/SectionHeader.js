import { Box, Stack, Typography } from "@mui/material";

const SectionHeader = ({ icon, title, subtitle, action }) => (
  <Stack
    direction="row"
    alignItems="center"
    justifyContent="space-between"
    flexWrap="wrap"
    gap={1}
    mb={2.5}
  >
    <Stack direction="row" alignItems="center" spacing={1.2}>
      <Box>{icon}</Box>

      <Box>
        <Typography fontWeight={750}>{title}</Typography>

        {subtitle && (
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>
    </Stack>

    {action}
  </Stack>
);

export default SectionHeader;