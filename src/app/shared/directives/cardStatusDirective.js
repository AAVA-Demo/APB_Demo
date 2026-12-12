(function(){
'use strict';
angular.module('creditCardApp').directive('cardStatus',[function(){
return{
restrict:'E',
scope:{status:'@'},
template:'<span class="label" ng-class="{\"label-success\":status===\"Active\",\"label-danger\":status===\"Blocked\",\"label-warning\":status===\"Expired\"}">{{status}}</span>'
};
}]);
})();