import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'

export default function ProductRequestStatus({ isLoading, retry, loadingText }) {
  if (isLoading) {
    return (
      <Stack className="request-status" role="status" direction="row" sx={{ alignItems: 'center', gap: 1.5 }}>
        <CircularProgress size={22} aria-hidden="true" />
        {loadingText}
      </Stack>
    )
  }

  return (
    <Stack className="request-status" spacing={1.5}>
      <Alert severity="error">Не удалось загрузить данные. Попробуйте ещё раз.</Alert>
      <Button type="button" variant="outlined" onClick={retry} sx={{ alignSelf: 'flex-start' }}>Повторить загрузку</Button>
    </Stack>
  )
}
