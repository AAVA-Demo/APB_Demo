(function(){
'use strict';
angular.module('creditCardModule').directive('cardList',['$compile','CardManagementService',function($compile,CardManagementService){
return{
restrict:'E',
scope:{cards:'=',onSelect:'&'},
templateUrl:'src/app/credit-card/views/card-list.html',
link:function(scope,element,attrs){
scope.selectCard=function(card){
if(scope.onSelect){
scope.onSelect({card:card});
}
};
}
};
}]);
})();