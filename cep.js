import React, { useState } from 'react'

export default function AddressForm() {
  const [cep, setCep] = useState('')
  const [street, setStreet] = useState('')
  const [number, setNumber] = useState('')
  const [neighborhood, setNeighborhood] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [loading, setLoading] = useState(false)
  const [cepError, setCepError] = useState(false)

  const handleCepBlur = () => {
    if (/\d{5}-?\d{3}/.test(cep)) {
      loadCepInfo(cep)
    } else {
      showCepError()
    }
  }

  const loadCepInfo = (cep) => {
    setLoading(true)
    setCepError(false)

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then(res => res.json())
      .then(cepInfo => {
        setLoading(false)
        if (cepInfo.erro) {
          cleanAddressFields()
        } else {
          setStreet(cepInfo.logradouro || '')
          setNeighborhood(cepInfo.bairro || '')
          setCity(cepInfo.localidade || '')
          setState(cepInfo.uf || '')
        }
      })
      .catch(() => {
        setLoading(false)
        showCepError()
      })
  }

  const cleanCepError = () => {
    setCepError(false)
  }

  const showCepError = () => {
    setCepError(true)
    cleanAddressFields()
  }

  const cleanAddressFields = () => {
    setStreet('')
    setNumber('')
    setNeighborhood('')
    setCity('')
    setState('')
  }

  return (
    <main>
      <form className={loading ? 'loading' : ''}>
        <div className="row cep">
          <label htmlFor="cep">CEP:</label>
          <input
            id="cep"
            value={cep}
            onChange={(e) => setCep(e.target.value)}
            onFocus={cleanCepError}
            onBlur={handleCepBlur}
            className={cepError ? 'input-cep-error' : ''}
          />
          {loading && (
            <img id="loading" src="/loading.gif" alt="Carregando..." />
          )}
        </div>

        {cepError && (
          <span id="cepError" className="error">
            CEP inválido
          </span>
        )}

        <div className="row">
          <label htmlFor="street">Rua:</label>
          <input
            id="street"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
          />
        </div>

        <div className="row">
          <label htmlFor="number">Número:</label>
          <input
            id="number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />
        </div>

        <div className="row">
          <label htmlFor="neighborhood">Bairro:</label>
          <input
            id="neighborhood"
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
          />
        </div>

        <div className="row">
          <label htmlFor="city">Cidade:</label>
          <input
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        <div className="row">
          <label htmlFor="state">Estado:</label>
          <input
            id="state"
            value={state}
            onChange={(e) => setState(e.target.value)}
          />
        </div>
      </form>
    </main>
  )
}
