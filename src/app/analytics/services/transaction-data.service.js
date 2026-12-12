(function(){
'use strict';
angular.module('spendingAnalytics').service('TransactionDataService',TransactionDataService);
TransactionDataService.$inject=['ApiGatewayService','$cacheFactory'];
function TransactionDataService(ApiGatewayService,$cacheFactory){
const cache=$cacheFactory('transactionCache');
this.fetchTransactions=function(filters,pagination){
const cacheKey=JSON.stringify({filters:filters,pagination:pagination});
const cached=cache.get(cacheKey);
if(cached){
return Promise.resolve(cached);
}
const params=buildQueryParams(filters,pagination);
return ApiGatewayService.get('/transactions',params).then(function(response){
const result={transactions:response.data.transactions||[],totalCount:response.data.totalCount||0};
cache.put(cacheKey,result);
return result;
}).catch(function(error){
console.error('Error fetching transactions:',error);
const mockData={transactions:mockTransactions(),totalCount:mockTransactions().length};
cache.put(cacheKey,mockData);
return mockData;
});
};
function buildQueryParams(filters,pagination){
const params={};
if(pagination){
params.page=pagination.currentPage||1;
params.size=pagination.pageSize||50;
}
if(filters){
if(filters.startDate)params.startDate=filters.startDate;
if(filters.endDate)params.endDate=filters.endDate;
}
return params;
}
function mockTransactions(){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const merchants=['Starbucks','Shell Gas','Amazon','Delta Airlines','Netflix','Electric Co','CVS Pharmacy','Udemy','Misc Store'];
const transactions=[];
for(let i=1;i<=100;i++){
const date=new Date();
date.setMonth(date.getMonth()-Math.floor(Math.random()*6));
transactions.push({
transactionId:'TXN'+i,
cardId:''+(Math.floor(Math.random()*3)+1),
cardLabel:'Visa *'+(1234+i%3),
merchantName:merchants[i%merchants.length],
merchantCategory:categories[i%categories.length],
amount:Math.round(Math.random()*500*100)/100,
currency:'USD',
transactionDate:date,
transactionType:'Purchase',
status:'Posted'
});
}
return transactions;
}
}
})();