(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',[function(){
return{restrict:'A',scope:{data:'=',onDrillDown:'&'},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(item){return item.category;});
var values=newData.map(function(item){return item.totalSpend;});
var colors=newData.map(function(item){return item.color||'#999';});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:colors}]},options:{responsive:true,maintainAspectRatio:false,onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=labels[index];
scope.$apply(function(){
scope.onDrillDown({category:category});
});
}
}}});
}
},true);
}};
}]);
})();