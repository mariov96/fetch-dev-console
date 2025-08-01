import React, { useState, useEffect } from 'react';
import { 
  Button, 
  Box, 
  Snackbar, 
  Alert, 
  Badge, 
  Menu, 
  MenuItem, 
  IconButton, 
  Tooltip 
} from '@mui/material';
import { BugReport, ExpandMore } from '@mui/icons-material';

export interface FetchDevConsoleProps {
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  theme?: 'light' | 'dark' | 'auto';
  size?: 'small' | 'medium' | 'large';
}

const POSITION_STYLES = {
  'bottom-right': { bottom: 20, right: 20 },
  'bottom-left': { bottom: 20, left: 20 },
  'top-right': { top: 20, right: 20 },
  'top-left': { top: 20, left: 20 },
};

const SIZE_CONFIG = {
  small: { iconSize: 20, buttonSize: 40 },
  medium: { iconSize: 24, buttonSize: 48 },
  large: { iconSize: 28, buttonSize: 56 },
};

export const FetchDevConsole: React.FC<FetchDevConsoleProps> = ({
  position = 'bottom-right',
  theme = 'auto',
  size = 'medium'
}) => {
  const [hasErrors, setHasErrors] = useState(false);
  const [errorCount, setErrorCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const { iconSize, buttonSize } = SIZE_CONFIG[size];
  const positionStyle = POSITION_STYLES[position];

  useEffect(() => {
    // Set up custom alert function
    const globalWindow = window as any;
    globalWindow.showConsoleAlert = (message: string) => {
      setAlertMessage(message);
      setShowAlert(true);
    };

    // Check for errors periodically
    const checkForErrors = () => {
      try {
        if (globalWindow.consoleCapture?.logs?.length > 0) {
          // Count errors and warnings
          const errors = globalWindow.consoleCapture.logs.filter((log: any) => 
            log.type === 'ERROR' || log.type === 'WARN'
          );
          const totalLogs = globalWindow.consoleCapture.logs.length;
          
          setErrorCount(errors.length);
          setTotalCount(totalLogs);
          
          // Show button if there are any console messages
          setHasErrors(totalLogs > 0);
        }
      } catch (error) {
        // Fallback: use original console if available
        if (globalWindow.consoleCapture?.originalMethods?.error) {
          globalWindow.consoleCapture.originalMethods.error('Error in FetchDevConsole:', error);
        } else {
          console.error('Error in FetchDevConsole:', error);
        }
      }
    };

    // Check immediately and then every 2 seconds
    checkForErrors();
    const interval = setInterval(checkForErrors, 2000);

    return () => {
      clearInterval(interval);
      delete globalWindow.showConsoleAlert;
    };
  }, []);

  const handleCopyConsole = async (errorsOnly = false) => {
    setAnchorEl(null); // Close the menu
    
    try {
      const globalWindow = window as any;
      if (globalWindow.copyAllConsole) {
        await globalWindow.copyAllConsole(errorsOnly);
      } else {
        // Fallback if the copy function isn't available
        const logs = globalWindow.consoleCapture?.logs || [];
        const filteredLogs = errorsOnly 
          ? logs.filter((log: any) => log.type === 'ERROR' || log.type === 'WARN')
          : logs;
          
        const currentUrl = window.location.href;
        const referrer = document.referrer || 'Direct navigation';
        const timestamp = new Date().toISOString();
        
        const header = `=== CONSOLE OUTPUT CAPTURED BY FETCHDEVCONSOLE ===
This console was copied from: ${currentUrl}
Referrer page: ${referrer}
Captured at: ${timestamp}
Filter: ${errorsOnly ? 'Errors and Warnings Only' : 'All Console Messages'}
Total messages: ${filteredLogs.length}
=======================================

`;
        
        const logOutput = filteredLogs
          .map((log: any) => `[${log.timestamp}] ${log.type}: ${log.message}`)
          .join('\n');
        
        const output = header + logOutput;
        
        await navigator.clipboard.writeText(output);
        const message = errorsOnly 
          ? `${filteredLogs.length} errors/warnings copied to clipboard!`
          : `${filteredLogs.length} console messages copied to clipboard!`;
        setAlertMessage(message);
        setShowAlert(true);
      }
    } catch (error) {
      setAlertMessage('Failed to copy console output');
      setShowAlert(true);
    }
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleCloseAlert = () => {
    setShowAlert(false);
  };

  // Show the button if there are any console messages
  if (!hasErrors) {
    return null;
  }

  const buttonColor = errorCount > 0 ? '#d32f2f' : '#1976d2';
  const hoverColor = errorCount > 0 ? '#b71c1c' : '#1565c0';

  return (
    <>
      <Box
        sx={{
          position: 'fixed',
          ...positionStyle,
          zIndex: 9999,
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Tooltip title={`FetchDevConsole: ${errorCount > 0 ? `${errorCount} console errors/warnings` : `${totalCount} console messages`}`}>
          <Badge 
            badgeContent={errorCount > 0 ? errorCount : totalCount} 
            color={errorCount > 0 ? "error" : "primary"}
            max={99}
            sx={{
              '& .MuiBadge-badge': {
                right: -3,
                top: 13,
              },
            }}
          >
            <IconButton
              onClick={isHovered ? handleMenuClick : () => handleCopyConsole(errorCount > 0)}
              sx={{
                backgroundColor: buttonColor,
                color: 'white',
                width: isHovered ? 'auto' : buttonSize,
                height: buttonSize,
                borderRadius: isHovered ? 2 : '50%',
                boxShadow: 3,
                transition: 'all 0.3s ease-in-out',
                minWidth: buttonSize,
                padding: isHovered ? '8px 16px' : '12px',
                '&:hover': {
                  backgroundColor: hoverColor,
                  transform: 'scale(1.05)',
                },
              }}
            >
              <BugReport sx={{ fontSize: iconSize }} />
              {isHovered && (
                <Box sx={{ 
                  ml: 1, 
                  display: 'flex', 
                  alignItems: 'center',
                  whiteSpace: 'nowrap',
                  fontSize: '0.875rem'
                }}>
                  {errorCount > 0 ? 'Copy Errors' : 'Copy Console'}
                  <ExpandMore sx={{ ml: 0.5, fontSize: 20 }} />
                </Box>
              )}
            </IconButton>
          </Badge>
        </Tooltip>
      </Box>
      
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
      >
        <MenuItem onClick={() => handleCopyConsole(true)} disabled={errorCount === 0}>
          Copy Errors & Warnings Only ({errorCount})
        </MenuItem>
        <MenuItem onClick={() => handleCopyConsole(false)}>
          Copy All Messages ({totalCount})
        </MenuItem>
      </Menu>
      
      <Snackbar
        open={showAlert}
        autoHideDuration={3000}
        onClose={handleCloseAlert}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseAlert} severity="success">
          {alertMessage}
        </Alert>
      </Snackbar>
    </>
  );
};
