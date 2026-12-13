(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q',function($http,$q){
var self=this;
var mockTransactions=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
for(var i=0;i<120;i++){
var monthOffset=Math.floor(i/10);
var date=new Date();
date.setMonth(date.getMonth()-monthOffset);
mockTransactions.push({
transactionId:'TX'+String(10000+i),
amount:Math.floor(Math.random()*8000)+200,
category:categories[Math.floor(Math.random()*categories.length)],
date:date.toISOString(),
merchant:'Merchant '+String(i%20),
cardId:'C00'+String((i%3)+1)
});
}
self.getTransactions=function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockTransactions);
},100);
return deferred.promise;
};
}]);
})();