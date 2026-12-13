(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q',function($http,$q){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const merchants=['Starbucks','Shell Gas','Amazon','Delta Airlines','Netflix','Electric Co','City Hospital','University','Walmart'];
function generateMockTransactions(page,pageSize,cardId){
const allTransactions=[];
for(let i=0;i<300;i++){
const cardIdx=(i%3)+1;
if(cardId&&cardIdx.toString()!==cardId)continue;
const date=new Date();
date.setDate(date.getDate()-i);
allTransactions.push({transactionId:'TXN'+(1000+i),cardId:cardIdx.toString(),cardNumber:'**** **** **** '+(1234+(cardIdx-1)*4444),date:date.toISOString().split('T')[0],merchant:merchants[i%merchants.length],category:categories[i%categories.length],amount:Math.floor(Math.random()*5000)+100,transactionType:'debit'});
}
const start=(page-1)*pageSize;
const end=start+pageSize;
const paginatedTransactions=allTransactions.slice(start,end);
return{transactions:paginatedTransactions,pagination:{currentPage:page,pageSize:pageSize,totalRecords:allTransactions.length,totalPages:Math.ceil(allTransactions.length/pageSize)}};
}
return{
getTransactions:function(page,pageSize,cardId){
let url='/api/transactions?page='+page+'&size='+pageSize;
if(cardId){
url+='&cardId='+cardId;
}
return $http.get(url).then(function(response){
return response.data;
}).catch(function(){
return generateMockTransactions(page,pageSize,cardId);
});
},
getTransactionsForAnalytics:function(){
return $http.get('/api/transactions/analytics').then(function(response){
return response.data;
}).catch(function(){
const mockData=[];
for(let i=0;i<500;i++){
const cardIdx=(i%3)+1;
const date=new Date();
date.setMonth(date.getMonth()-(i%12));
mockData.push({transactionId:'TXN'+(2000+i),cardId:cardIdx.toString(),cardNumber:'**** **** **** '+(1234+(cardIdx-1)*4444),date:date.toISOString().split('T')[0],merchant:merchants[i%merchants.length],category:categories[i%categories.length],amount:Math.floor(Math.random()*5000)+100,transactionType:'debit'});
}
return mockData;
});
}
};
}]);
})();