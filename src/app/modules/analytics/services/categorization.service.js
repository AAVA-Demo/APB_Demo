(function(){
'use strict';
angular.module('creditCardApp.analytics').service('CategorizationService',function(){
const categoryMap={
'Restaurant':'Food & Dining',
'Cafe':'Food & Dining',
'Gas Station':'Fuel',
'Store':'Shopping',
'Cinema':'Entertainment',
'Airline':'Travel',
'Hotel':'Travel',
'Electric':'Utilities',
'Water':'Utilities',
'Hospital':'Healthcare',
'Clinic':'Healthcare',
'Bookstore':'Education',
'University':'Education'
};
this.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
if(!txn.category||txn.category===''){
for(const key in categoryMap){
if(txn.merchant.includes(key)){
txn.category=categoryMap[key];
break;
}
}
if(!txn.category){
txn.category='Miscellaneous';
}
}
return txn;
});
};
});
})();