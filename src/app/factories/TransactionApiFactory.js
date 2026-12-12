(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionApiFactory',['$http','$q',function($http,$q){
var factory={};
factory.getTransactions=function(dateRange,cardIds){
var deferred=$q.defer();
var params={from:dateRange.from,to:dateRange.to};
if(cardIds&&cardIds.length>0){
params.cards=cardIds.join(',');
}
$http.get('/api/transactions',{params:params}).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockTransactions=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants={'Food & Dining':['Starbucks','McDonalds','Pizza Hut','Local Restaurant'],'Fuel':['Shell Gas Station','BP Fuel','Chevron'],'Shopping':['Amazon','Walmart','Target'],'Travel':['United Airlines','Marriott Hotel','Uber'],'Entertainment':['Netflix','Spotify','AMC Theaters'],'Utilities':['Electric Company','Internet Provider'],'Healthcare':['CVS Pharmacy','City Hospital'],'Education':['University Bookstore'],'Miscellaneous':['Misc Store']};
var cards=cardIds&&cardIds.length>0?cardIds:['card-001','card-002','card-003','card-004','card-005'];
for(var i=0;i<120;i++){
var randomCard=cards[Math.floor(Math.random()*cards.length)];
var randomCategory=categories[Math.floor(Math.random()*categories.length)];
var merchantList=merchants[randomCategory];
var randomMerchant=merchantList[Math.floor(Math.random()*merchantList.length)];
var randomDate=new Date();
randomDate.setDate(randomDate.getDate()-Math.floor(Math.random()*365));
var randomAmount=Math.floor(Math.random()*5000)+100;
mockTransactions.push({
transactionId:'txn-'+i,
cardId:randomCard,
amount:randomAmount,
transactionDate:randomDate.toISOString(),
merchant:randomMerchant,
category:randomCategory,
description:'Purchase at '+randomMerchant,
transactionType:'Debit'
});
}
deferred.resolve(mockTransactions);
});
return deferred.promise;
};
return factory;
}]);
})();