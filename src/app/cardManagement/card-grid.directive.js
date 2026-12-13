(function(){
'use strict';
angular.module('cardManagementModule').directive('cardGrid',['CardService',function(CardService){
return{
restrict:'E',
scope:{cards:'=',onSelect:'&'},
templateUrl:'src/app/cardManagement/card-grid.template.html',
link:function(scope){
scope.selectCard=function(cardId){
if(scope.onSelect){
scope.onSelect({cardId:cardId});
}
};
}
};
}]);
})();