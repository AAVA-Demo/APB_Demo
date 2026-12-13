(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.getTransactions=function(dateRange,cardIds){
var deferred=$q.defer();
var params={page:1,size:500};
if(dateRange&&dateRange.from){
params.dateFrom=dateRange.from;
}
if(dateRange&&dateRange.to){
params.dateTo=dateRange.to;
}
var mockTransactions=[];
for(var i=0;i<300;i++){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Starbucks','Shell Gas','Amazon','Uber','Netflix','Electric Co','City Hospital','University','Misc Store'];
var cards=['CC001','CC002','CC003'];
var randomCard=cards[i%3];
var randomCat=categories[i%9];
var randomMerch=merchants[i%9];
var date=new Date();
date.setMonth(date.getMonth()-(i%6));
date.setDate(Math.floor(Math.random()*28)+1);
mockTransactions.push({transactionId:'TXN'+String(2000+i),cardId:randomCard,cardNumber:'**** '+randomCard.substr(-4),transactionDate:date,merchantName:randomMerch,category:randomCat,amount:Math.round(Math.random()*500+50),currency:'USD',transactionType:'Debit',status:'Posted',description:randomMerch+' purchase'});
}
if(cardIds&&cardIds.length>0){
mockTransactions=mockTransactions.filter(function(t){return cardIds.indexOf(t.cardId)!==-1;});
}
deferred.resolve(mockTransactions);
return deferred.promise;
};
return factory;
}]);
})();