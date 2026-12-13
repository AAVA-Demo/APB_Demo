(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.fetchTransactions=function(userId,options){
var deferred=$q.defer();
var token=AuthService.getToken();
if(!token){
deferred.reject('Not authenticated');
return deferred.promise;
}
var params={userId:userId};
if(options&&options.months){
params.months=options.months;
}
if(options&&options.cardId){
params.cardId=options.cardId;
}
$http({method:'GET',url:'/api/transactions',params:params,headers:{'Authorization':'Bearer '+token}}).then(function(response){
deferred.resolve(response.data||[]);
},function(error){
if(error.status===404||error.status===500){
var mockTransactions=factory.generateMockTransactions(userId,options);
deferred.resolve(mockTransactions);
}else{
deferred.reject(error);
}
});
return deferred.promise;
};
factory.generateMockTransactions=function(userId,options){
var transactions=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Restaurant A','Gas Station B','Store C','Airline D','Cinema E','Electric Co','Hospital F','University G','Other H'];
var months=options&&options.months?options.months:12;
var cardId=options&&options.cardId?options.cardId:'card001';
var count=50;
for(var i=0;i<count;i++){
var date=new Date();
date.setMonth(date.getMonth()-Math.floor(Math.random()*months));
transactions.push({transactionId:'txn'+i,cardId:cardId,amount:Math.floor(Math.random()*500)+10,category:categories[Math.floor(Math.random()*categories.length)],merchant:merchants[Math.floor(Math.random()*merchants.length)],transactionDate:date,description:'Transaction '+i});
}
return transactions;
};
return factory;
}]);
})();