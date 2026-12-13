(function(){
'use strict';
angular.module('creditCardApp').service('transactionDataService',['$http','$q','$cacheFactory','TransactionModel',function($http,$q,$cacheFactory,TransactionModel){
const self=this;
const cache=$cacheFactory('transactionCache');
self.getTransactions=function(periodMonths){
const cacheKey='transactions_'+periodMonths;
const cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
const deferred=$q.defer();
$http.get('/api/transactions',{params:{period:periodMonths+'m'}}).then(function(response){
const transactions=response.data.map(function(t){return new TransactionModel(t);});
cache.put(cacheKey,transactions);
deferred.resolve(transactions);
},function(error){
const mockData=self.generateMockTransactions(periodMonths);
cache.put(cacheKey,mockData);
deferred.resolve(mockData);
});
return deferred.promise;
};
self.generateMockTransactions=function(months){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const transactions=[];
const now=new Date();
for(let m=0;m<months;m++){
for(let i=0;i<15;i++){
const date=new Date(now.getFullYear(),now.getMonth()-m,Math.floor(Math.random()*28)+1);
transactions.push(new TransactionModel({transactionId:'TXN'+m+'-'+i,cardId:'CARD-001',amount:Math.floor(Math.random()*500)+20,category:categories[Math.floor(Math.random()*categories.length)],merchant:'Merchant '+i,transactionDate:date,description:'Transaction '+i}));
}
}
return transactions;
};
}]);
})();