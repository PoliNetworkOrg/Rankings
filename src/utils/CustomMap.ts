export default class CustomMap<K, V> extends Map<K, V> {
  public keysArr(): K[] {
    return Array.from(this.keys())
  }
}
