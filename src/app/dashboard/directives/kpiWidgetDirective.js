(function(){
'use strict';
angular.module('dashboardModule').directive('kpiWidget',function(){
return{
restrict:'E',
scope:{
title:'@',
value:'=',
icon:'@',
format:'@'
},
template:'<div class="kpi-widget">'+
'<div class="kpi-icon" ng-if="icon">{{icon}}</div>'+
'<h4>{{title}}</h4>'+
'<div class="kpi-value">{{formattedValue}}</div>'+
'</div>',
link:function(scope){
scope.$watch('value',function(newVal){
if(scope.format==='currency'){
scope.formattedValue='₹'+(newVal||0).toLocaleString();
}else{
scope.formattedValue=(newVal||0).toLocaleString();
}
});
}
};
});
})();