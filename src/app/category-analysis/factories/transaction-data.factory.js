(function(){
'use strict';
angular.module('app.categoryAnalysis').factory('TransactionDataFactory',['$q','API_CONFIG',function($q,API_CONFIG){
const factory={};
factory.fetchTransactions=function(){
const deferred=$q.defer();
const mockTransactions=[];
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const cards=['CC001','CC002','CC003'];
for(let i=0;i<12;i++){
const month=('0'+(i+1)).slice(-2);
const year=2024;
const date=year+'-'+month+'-15';
for(let j=0;j<10;j++){
const amount=Math.floor(Math.random()*5000)+500;
mockTransactions.push({
transactionId:'TXN'+i+j,
cardId:cards[j%3],
amount:amount,
merchant:'Merchant '+(j+1),
date:date,
category:categories[j%categories.length],
description:'Transaction '+j
});
}
}
deferred.resolve(mockTransactions);
return deferred.promise;
};
return factory;
}]);
})();