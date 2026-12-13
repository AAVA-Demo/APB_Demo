(function(){
'use strict';
angular.module('app.models').factory('Transaction',Transaction);
Transaction.$inject=[];
function Transaction(){
function TransactionModel(data){
angular.extend(this,data);
}
TransactionModel.prototype.getFormattedDate=function(){
var d=new Date(this.transactionDate);
return d.toLocaleDateString();
};
return TransactionModel;
}
})();