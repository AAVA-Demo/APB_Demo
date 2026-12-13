(function(){
'use strict';
angular.module('app.models',[]).factory('Card',Card);
Card.$inject=[];
function Card(){
function CardModel(data){
angular.extend(this,data);
}
CardModel.prototype.calculateUtilization=function(){
return this.creditLimit>0?((this.outstandingBalance/this.creditLimit)*100).toFixed(2):0;
};
return CardModel;
}
})();