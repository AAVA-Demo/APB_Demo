(function(){
'use strict';
angular.module('creditCardApp')
.service('categoryService',[function(){
var self=this;
var categoryMap={
'Food & Dining':['restaurant','cafe','food','dining'],
'Fuel':['fuel','gas','petrol'],
'Shopping':['shop','store','mall','amazon'],
'Travel':['travel','flight','hotel','taxi'],
'Entertainment':['movie','cinema','netflix','game'],
'Utilities':['electric','water','internet','bill'],
'Healthcare':['hospital','clinic','pharmacy','medical'],
'Education':['school','college','university','book'],
'Miscellaneous':[]
};
self.assignCategories=function(transactions){
return transactions.map(function(txn){
var category='Miscellaneous';
var merchant=(txn.merchantName||'').toLowerCase();
for(var cat in categoryMap){
var keywords=categoryMap[cat];
for(var i=0;i<keywords.length;i++){
if(merchant.indexOf(keywords[i])!==-1){
category=cat;
break;
}
}
if(category!=='Miscellaneous')break;
}
txn.category=category;
return txn;
});
};
}]);
})();