export default {
    data: {
        valueBox0: 0,
        valueBox1: 0,
        selectedBoxIndex: -1
    },
    onShow() {
        this.enableCrownFocus();
    },
    selectBox(index) {
        this.selectedBoxIndex = index;
        this.enableCrownFocus();
    },
    // Proxy for ensuring the hidden slider is focused
    enableCrownFocus() {
        if (this.$refs.crownProxy) {
            this.$refs.crownProxy.rotation({ focus: true });
        }
    },
    // event handler for Crown rotation
    handleCrownChange(e) {
        if (this.selectedBoxIndex === 0) {
            this.valueBox0 = e.value;
        } else if (this.selectedBoxIndex === 1) {
            this.valueBox1 = e.value;
        }
    },
    onHide() {
        this.disableCrownFocus();
    },
    onDestroy() {
        this.disableCrownFocus();
    },
    disableCrownFocus() {
        if (this.$refs.crownProxy) {
            this.$refs.crownProxy.rotation({ focus: false });
        }
    }
}