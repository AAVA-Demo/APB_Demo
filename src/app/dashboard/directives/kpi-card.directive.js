(function(){
'use strict';
angular.module('creditCard.dashboard').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@',color:'@'},
template:'<div class="panel panel-default">'+
'<div class="panel-body text-center">'+
'<i class="{{icon}} fa-3x {{color}}"></i>'+
'<h4 class="{{color}}">{{label}}</h4>'+
'<h2>{{value|currency}}</h2>'+
'</div>'+
'</div>'
};
}]);
})();