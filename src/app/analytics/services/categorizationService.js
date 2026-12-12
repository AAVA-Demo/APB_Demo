(function(){
'use strict';
angular.module('analyticsModule')
.service('categorizationService',[function(){
var self=this;
var categoryMap={
'Starbucks':'Food & Dining','Chipotle':'Food & Dining',
'Shell Gas':'Fuel','BP Gas':'Fuel',
'Amazon':'Shopping','Target':'Shopping','Best Buy':'Shopping',
'Delta Airlines':'Travel','Uber':'Travel',
'Netflix':'Entertainment','Spotify':'Entertainment',
'Electric Company':'Utilities','Water Company':'Utilities',
'CVS Pharmacy':'Healthcare',
'Coursera':'Education'
};
self.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
if(!txn.category||txn.category==='Miscellaneous'){
txn.category=categoryMap[txn.merchantName]||'Miscellaneous';
}
return txn;
});
};
}]);
})();