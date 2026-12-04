async function openDiscoverOptions(page){
 const closed=page.locator('#screen .discover-options:not([open]) > summary');
 if(await closed.count())await closed.click();
}
module.exports={openDiscoverOptions};
