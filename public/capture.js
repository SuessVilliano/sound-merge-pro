// Silent output keeps the capture graph pulled without software monitoring.
class Take extends AudioWorkletProcessor {
  constructor() { super(); this.port.onmessage = event => { this.record = event.data } }
  process(inputs) {
    const pcm = inputs[0]?.[0]
    if (this.record && pcm) this.port.postMessage({time: currentTime, pcm})
    return true
  }
}
registerProcessor('take', Take)
