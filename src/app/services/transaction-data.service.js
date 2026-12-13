(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q',function($http,$q){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.getTransactions=function(userId,period){
const mockTransactions=[];
const now=new Date();
for(let i=0;i<120;i++){
const date=new Date(now);
date.setDate(date.getDate()-i);
mockTransactions.push({id:'txn-'+i,cardId:['1','2','3'][i%3],amount:Math.floor(Math.random()*5000)+100,category:categories[i%categories.length],date:date,description:'Transaction '+i,merchantName:'Merchant '+i});
}
return $q.resolve(mockTransactions);
};
}]);
})();