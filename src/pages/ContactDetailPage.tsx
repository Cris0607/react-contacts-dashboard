import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import type { ContactDetail } from '../types/contact'
import { getContact } from '../services/contactsService'

function ContactDetailPage() {
  const { id } = useParams()
  return id ? <ContactDetailView key={id} id={id} /> : null
}

function ContactDetailView({ id }: { id: string }) {
  const [contact, setContact] = useState<ContactDetail | null | undefined>(undefined)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    getContact(id, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setContact(result)
      })
      .catch(() => {
        if (!controller.signal.aborted) setError('No se pudo cargar el contacto')
      })
    return () => controller.abort()
  }, [id])

  if (error || contact === null) {
    return (
      <div className="alert alert-danger" role="alert">
        {error ?? 'Contacto no encontrado'}
      </div>
    )
  }

  if (!contact) {
    return <p className="text-muted">Cargando...</p>
  }

  return (
    <div className="card">
      <div className="card-body">
        <h3 className="card-title">{contact.name}</h3>

        <p className="mb-1">
          {contact.email} · {contact.phone}
        </p>

        <p className="text-muted">
          {contact.company.name} · {contact.website}
        </p>

        <Link to="/contactos" className="btn btn-outline-primary">
          Volver
        </Link>
      </div>
    </div>
  )
}

export default ContactDetailPage
