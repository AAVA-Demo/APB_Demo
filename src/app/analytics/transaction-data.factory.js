(function(){
'use strict';
angular.module('analyticsModule').factory('TransactionDataFactory',['$resource',function($resource){
return $resource('/api/users/:userId/transactions',{userId:'@userId'},{
getTransactions:{method:'GET',isArray:true,interceptor:{response:function(response){
if(!response.data||response.data.length===0){
var demoData=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
for(var i=0;i<50;i++){
var d=new Date();
d.setMonth(d.getMonth()-Math.floor(Math.random()*12));
demoData.push({
transactionId:'txn'+i,
cardId:'card1',
amount:Math.floor(Math.random()*500)+10,
category:categories[Math.floor(Math.random()*categories.length)],
merchant:'Merchant '+i,
date:d.toISOString().substring(0,10),
description:'Transaction '+i
});
}
return demoData;
}
return response.data;
}}}
});
}]);
})();