(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService',['$http','$q','CategoryService',function($http,$q,CategoryService){
var self=this;
self.getTransactions=function(dateRange){
return self.getMockTransactions().then(function(transactions){
return transactions.map(function(txn){
txn.category=CategoryService.categorize(txn);
return txn;
});
});
};
self.getMockTransactions=function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Starbucks','Shell Gas','Amazon','Delta Airlines','Netflix','Electric Company','CVS Pharmacy','Udemy','Misc Store'];
var transactions=[];
for(var i=0;i<50;i++){
var catIndex=i%categories.length;
transactions.push({
transactionId:'TXN'+(1000+i),
cardId:''+(1+(i%3)),
amount:Math.random()*500+10,
merchantName:merchants[catIndex],
category:categories[catIndex],
transactionDate:new Date(2024,0,1+Math.floor(i/2)),
description:'Transaction at '+merchants[catIndex]
});
}
return $q.resolve(transactions);
};
}]);
})();