(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',[function(){
return{
restrict:'E',
scope:{data:'=',type:'@'},
template:'<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='canvas_'+Math.random().toString(36).substr(2,9);
scope.$watch('data',function(newVal){
if(newVal&&newVal.length>0){
var ctx=document.getElementById(scope.canvasId);
if(ctx){
new Chart(ctx,{
type:scope.type||'bar',
data:{
labels:newVal.map(function(d){return d.label||d.category||d.month;}),
datasets:[{label:'Value',data:newVal.map(function(d){return d.value||d.totalAmount||d.totalSpend;}),backgroundColor:'#4BC0C0'}]
},
options:{responsive:true,maintainAspectRatio:false}
});
}
}
});
}
};
}]);
})();