describe('HX-Retarget response header', function() {

    beforeEach(() => {
        setupTest(this.currentTest)
    })

    afterEach(() => {
        cleanupTest(this.currentTest)
    })

    it('sets ctx.target to the retargeted element, not the selector string', async function () {
        mockResponse('GET', '/test', 'Retargeted', {headers: {'HX-Retarget': '#new-target'}})
        let container = createProcessedHTML('<div><button hx-get="/test">Click Me!</button><div id="new-target"></div></div>')
        let btn = container.querySelector('button')
        let target = container.querySelector('#new-target')
        let seenTarget
        htmx.on(btn, 'htmx:after:swap', (evt) => { seenTarget = evt.detail.ctx.target })
        btn.click()
        await forRequest()
        target.innerHTML.should.equal('Retargeted')
        assert.instanceOf(seenTarget, Element)
        seenTarget.should.equal(target)
    })
})
