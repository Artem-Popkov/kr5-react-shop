export default function ProductRequestStatus({ isLoading, error, retry, loadingText }) {
  if (isLoading) {
    return <p className="request-status" role="status">{loadingText}</p>
  }

  return (
    <div className="request-status">
      <p role="alert">{error.message || 'Не удалось получить данные.'}</p>
      <button className="catalog-reset" type="button" onClick={retry}>Повторить загрузку</button>
    </div>
  )
}
