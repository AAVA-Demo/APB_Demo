(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','AuthService',function($http,$q,AuthService){
this.getTransactions=function(userId,period){
const token=AuthService.getToken();
return $http({method:'GET',url:'/api/transactions',params:{userId:userId,period:period},headers:{'Authorization':'Bearer '+token}}).then(function(response){return response.data;}).catch(function(){
const mockTransactions=[];
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
for(let i=0;i<12;i++){
const month=new Date();
month.setMonth(month.getMonth()-i);
const monthStr=month.getFullYear()+'-'+String(month.getMonth()+1).padStart(2,'0');
for(let j=0;j<20;j++){
const category=categories[Math.floor(Math.random()*categories.length)];
mockTransactions.push({transactionId:'txn_'+i+'_'+j,cardId:'card'+(Math.floor(Math.random()*3)+1),amount:Math.random()*500+10,category:category,date:new Date(month.getFullYear(),month.getMonth(),Math.floor(Math.random()*28)+1),description:'Transaction '+j+' in '+monthStr});
}}
return mockTransactions;
});
};
}]);
})();