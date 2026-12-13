(function(){
'use strict';
angular.module('analyticsModule').service('CategorizationService',[function(){
var self=this;
var categoryKeywords={'Food & Dining':['restaurant','cafe','food','dining','pizza','burger','starbucks'],'Fuel':['gas','fuel','petrol','shell','exxon','chevron'],'Shopping':['amazon','walmart','target','shop','store','mall'],'Travel':['airline','hotel','uber','lyft','travel','flight','booking'],'Entertainment':['movie','cinema','netflix','spotify','game','concert'],'Utilities':['electric','water','internet','phone','utility','bill'],'Healthcare':['hospital','pharmacy','doctor','medical','health','clinic'],'Education':['school','university','course','tuition','education','books'],'Miscellaneous':[]};
self.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
if(txn.category){return txn;}
var merchant=(txn.merchantName||'').toLowerCase();
var desc=(txn.description||'').toLowerCase();
var category='Miscellaneous';
for(var cat in categoryKeywords){
if(categoryKeywords[cat].some(function(keyword){return merchant.includes(keyword)||desc.includes(keyword);})){
category=cat;
break;
}
}
txn.category=category;
return txn;
});
};
}]);
})();