'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { CheckCircle2, Download, ExternalLink, FileText, Package, ScrollText } from 'lucide-react';
import adminService from '@/lib/services/admin';
import { formatShipmentStatusLabel, isShiprocketShipment } from '@/lib/orderDisplay';
import styles from './orders.module.css';

export default function ShiprocketShipping({ order, onShipmentChange, compact = false }) {
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const shipment = order?.shipment || null;
  const sent = isShiprocketShipment(shipment);
  const failed = shipment?.status === 'failed';
  const orderCancelled = (order?.order_status || '').toLowerCase() === 'cancelled';

  const run = async (key, action) => {
    setBusy(key);
    setError('');
    try {
      await action();
    } catch (err) {
      const message = err.message || 'Shiprocket request failed';
      setError(message);
      toast.error(message);
    } finally {
      setBusy('');
    }
  };

  const send = (e) => {
    e?.stopPropagation();
    run('send', async () => {
      const next = await adminService.sendOrderToShiprocket(order.order_id);
      onShipmentChange(order.order_id, next);
      toast.success('Order sent to Shiprocket');
    });
  };

  const openPdf = (e, key, fetcher, urlField) => {
    e?.stopPropagation();
    const win = window.open('', '_blank');
    run(key, async () => {
      try {
        const data = await fetcher(order.order_id);
        const url = data[urlField];
        if (!url) throw new Error('No PDF URL returned');
        if (win) win.location.href = url;
        else window.location.href = url;
      } catch (err) {
        win?.close();
        throw err;
      }
    });
  };

  if (compact) {
    if (sent) {
      return (
        <span
          className={styles.dlSentBadge}
          title={formatShipmentStatusLabel(shipment.status)}
        >
          <CheckCircle2 size={14} />
          Shiprocket
        </span>
      );
    }
    if (orderCancelled) return <span className={styles.muted}>—</span>;
    return (
      <button
        type="button"
        className={styles.dlSendBtnSmall}
        onClick={send}
        disabled={busy === 'send'}
      >
        <Package size={13} />
        {busy === 'send' ? 'Sending…' : 'Shiprocket'}
      </button>
    );
  }

  return (
    <div className={styles.dlPanel}>
      {sent ? (
        <>
          <div className={styles.dlSentRow}>
            <CheckCircle2 size={20} className={styles.dlTick} />
            <div>
              <p className={styles.dlSentTitle}>Sent to Shiprocket</p>
              <p className={styles.dlSentMeta}>
                SR order <strong>{shipment.shiprocket_order_id}</strong>
                {shipment.awb_code ? (
                  <>
                    {' '}
                    · AWB <strong>{shipment.awb_code}</strong>
                  </>
                ) : null}
              </p>
              <p className={styles.dlSentMeta}>
                Status: <strong>{formatShipmentStatusLabel(shipment.status)}</strong>
                {shipment.courier_name ? ` · ${shipment.courier_name}` : ''}
              </p>
            </div>
          </div>
          <div className={styles.dlActions}>
            <button
              type="button"
              className={styles.dlActionBtn}
              onClick={(e) =>
                openPdf(e, 'invoice', adminService.getShiprocketInvoice, 'invoice_url')
              }
              disabled={Boolean(busy)}
            >
              <FileText size={14} />
              {busy === 'invoice' ? 'Loading…' : 'Invoice'}
            </button>
            <button
              type="button"
              className={styles.dlActionBtn}
              onClick={(e) =>
                openPdf(e, 'label', adminService.getShiprocketLabel, 'label_url')
              }
              disabled={Boolean(busy)}
              title={
                shipment.awb_code
                  ? 'Shipping label PDF'
                  : 'Assign AWB in Shiprocket first if this fails'
              }
            >
              <Download size={14} />
              {busy === 'label' ? 'Loading…' : 'Label'}
            </button>
            <button
              type="button"
              className={styles.dlActionBtn}
              onClick={(e) =>
                openPdf(e, 'manifest', adminService.getShiprocketManifest, 'manifest_url')
              }
              disabled={Boolean(busy)}
              title="Manifest PDF (needs AWB + pickup in Shiprocket)"
            >
              <ScrollText size={14} />
              {busy === 'manifest' ? 'Loading…' : 'Manifest'}
            </button>
            {shipment.tracking_url && (
              <a
                href={shipment.tracking_url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.dlActionBtn}
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={14} />
                Track
              </a>
            )}
          </div>
          <p className={styles.muted} style={{ margin: 0, fontSize: '0.78rem' }}>
            {!shipment.awb_code && 'Assign AWB for label & manifest.'}
          </p>
        </>
      ) : (
        <>
          {failed && (
            <p className={styles.dlCancelledNote}>
              Last Shiprocket push failed. Fix settings and try again.
            </p>
          )}
          <button
            type="button"
            className={styles.dlSendBtn}
            onClick={send}
            disabled={busy === 'send' || orderCancelled}
          >
            <Package size={16} />
            {busy === 'send' ? 'Sending to Shiprocket…' : 'Send to Shiprocket'}
          </button>
          {orderCancelled && (
            <p className={styles.muted}>Cancelled orders cannot be shipped.</p>
          )}
        </>
      )}
      {error && <p className={styles.dlError}>{error}</p>}
    </div>
  );
}