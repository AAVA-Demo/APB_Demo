(function(){
'use strict';
angular.module('transactionManagement').service('TransactionDataService',TransactionDataService);
TransactionDataService.$inject=['ApiGatewayService'];
function TransactionDataService(ApiGatewayService){
this.fetchTransactions=function(filters,pagination){
const params=buildQueryParams(filters,pagination);
return ApiGatewayService.get('/transactions',params).then(function(response){
return{transactions:response.data.transactions,totalCount:response.data.totalCount};
}).catch(function(error){
console.error('Error fetching transactions:',error);
return{transactions:mockTransactions(),totalCount:mockTransactions().length};
});
};
this.fetchTransactionDetail=function(transactionId){
return ApiGatewayService.get('/transactions/'+transactionId).then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching transaction detail:',error);
return mockTransactions().find(function(t){return t.transactionId===transactionId;})||{};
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
if(filters.cardIds&&filters.cardIds.length>0)params.cardId=filters.cardIds.join(',');
if(filters.merchantName)params.merchantName=filters.merchantName;
if(filters.minAmount)params.minAmount=filters.minAmount;
if(filters.maxAmount)params.maxAmount=filters.maxAmount;
}
return params;
}
function mockTransactions(){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const merchants=['Starbucks','Shell Gas','Amazon','Delta Airlines','Netflix','Electric Co','CVS Pharmacy','Udemy','Misc Store'];
const transactions=[];
for(let i=1;i<=50;i++){
const date=new Date();
date.setDate(date.getDate()-Math.floor(Math.random()*90));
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