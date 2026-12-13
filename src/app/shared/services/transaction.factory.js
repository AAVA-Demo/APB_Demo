(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.fetchTransactions=function(params){
var deferred=$q.defer();
var page=params.page||1;
var size=params.size||50;
var mockTransactions=[];
for(var i=0;i<150;i++){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Starbucks','Shell Gas','Amazon','Uber','Netflix','Electric Co','City Hospital','University','Misc Store'];
var cardIds=['CC001','CC002','CC003'];
var randomCard=cardIds[i%3];
var randomCat=categories[i%9];
var randomMerch=merchants[i%9];
var date=new Date();
date.setDate(date.getDate()-i);
mockTransactions.push({transactionId:'TXN'+String(1000+i),cardId:randomCard,cardNumber:'**** '+randomCard.substr(-4),transactionDate:date,merchantName:randomMerch,category:randomCat,amount:Math.round(Math.random()*500+50),currency:'USD',transactionType:'Debit',status:i%10===0?'Pending':'Posted',description:randomMerch+' purchase'});
}
var start=(page-1)*size;
var end=start+size;
var paginatedData=mockTransactions.slice(start,end);
if(params.search){
paginatedData=paginatedData.filter(function(t){return t.merchantName.toLowerCase().indexOf(params.search.toLowerCase())!==-1||t.description.toLowerCase().indexOf(params.search.toLowerCase())!==-1;});
}
if(params.cardId){
paginatedData=paginatedData.filter(function(t){return t.cardId===params.cardId;});
}
if(params.category){
paginatedData=paginatedData.filter(function(t){return t.category===params.category;});
}
if(params.dateFrom){
paginatedData=paginatedData.filter(function(t){return new Date(t.transactionDate)>=new Date(params.dateFrom);});
}
if(params.dateTo){
paginatedData=paginatedData.filter(function(t){return new Date(t.transactionDate)<=new Date(params.dateTo);});
}
deferred.resolve({transactions:paginatedData,totalCount:mockTransactions.length});
return deferred.promise;
};
factory.getTransactionById=function(transactionId){
var deferred=$q.defer();
factory.fetchTransactions({page:1,size:200}).then(function(data){
var txn=data.transactions.find(function(t){return t.transactionId===transactionId;});
deferred.resolve(txn);
});
return deferred.promise;
};
return factory;
}]);
})();