(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$q',function($q){
var mockTransactions=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants={'Food & Dining':['Restaurant A','Cafe B','Diner C'],'Fuel':['Gas Station X','Petrol Y'],'Shopping':['Mall Z','Store W'],'Travel':['Airline P','Hotel Q'],'Entertainment':['Cinema R','Theater S'],'Utilities':['Electric Co','Water Co'],'Healthcare':['Pharmacy T','Clinic U'],'Education':['School V','College W'],'Miscellaneous':['Misc A','Misc B']};
for(var i=0;i<500;i++){
var cat=categories[Math.floor(Math.random()*categories.length)];
var merch=merchants[cat][Math.floor(Math.random()*merchants[cat].length)];
var amount=Math.floor(Math.random()*5000)+100;
var date=new Date();
date.setDate(date.getDate()-Math.floor(Math.random()*365));
mockTransactions.push({transactionId:'TXN'+i,cardId:'CC00'+(Math.floor(Math.random()*3)+1),amount:amount,category:cat,merchantName:merch,transactionDate:date,description:cat+' at '+merch});
}
this.getTransactions=function(limit){
var deferred=$q.defer();
setTimeout(function(){
var result=mockTransactions.slice(0,limit||10000);
deferred.resolve(result);
},600);
return deferred.promise;
};
this.getTransactionsByCategory=function(category){
var deferred=$q.defer();
setTimeout(function(){
var filtered=mockTransactions.filter(function(t){return t.category===category;});
deferred.resolve(filtered);
},400);
return deferred.promise;
};
}]);
})();