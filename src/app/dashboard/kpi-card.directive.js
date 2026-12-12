(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{
label:'@',
value:'<',
icon:'@'
},
template:'<div class="kpi-widget panel panel-default"><div class="panel-heading"><i class="{{icon}}"></i> {{label}}</div><div class="panel-body"><h3>₹{{value|number:0}}</h3></div></div>'
};
}]);
})();