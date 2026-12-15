(function(){
'use strict';
angular.module('creditCardApp')
.factory('CategoryMapperFactory',[function(){
var mccMapping={
'5812':'Food & Dining','5814':'Food & Dining','5411':'Food & Dining',
'5541':'Fuel','5542':'Fuel',
'5311':'Shopping','5651':'Shopping','5661':'Shopping','5691':'Shopping',
'3000':'Travel','3001':'Travel','4511':'Travel','4722':'Travel',
'7832':'Entertainment','7922':'Entertainment','7929':'Entertainment',
'4900':'Utilities','4814':'Utilities',
'8011':'Healthcare','8021':'Healthcare','8031':'Healthcare',
'8211':'Education','8220':'Education','8241':'Education'
};
return{
categorizeTransactions:function(transactions){
return transactions.map(function(txn){
if(!txn.category||txn.category===''){
txn.category=mccMapping[txn.mccCode]||'Miscellaneous';
}
return txn;
});
}
};
}]);
})();